/**
============================================================================
@project EliTechWiz-V4
@title WhatsApp Session ID Generator
@author LavvorStudio
@copyright 2026 LavvorStudio. All rights reserved.
@version 1.0.0
@date 09 April 2026
@license MIT
@repository https://github.com/Eliahhango/EliTechWiz-V4-Session
============================================================================
Generate WhatsApp Session IDs, QR, Pairing Code
One File Customization, Easy Deploy, Fast Setup
============================================================================
@note This software is property of LavvorStudio
@note Developers can use this for their own bot projects
@note But claiming as your own or removing credits is prohibited
@note You may modify and customize for personal use
@note Commercial use requires prior permission
============================================================================
*/
import express from 'express';
import fs from 'fs-extra';
import path from 'path';
import zlib from 'zlib';
import pino from "pino";
import giftedBtns from 'gifted-btns';
const { sendButtons } = giftedBtns;
import config from './config.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();
const sessionDir = path.join(__dirname, 'auth_info_elitechwiz_v4');
const PAIRING_TIMEOUT_MS = 180000;

async function cleanAuthDir(id) {
    const sessionPath = path.join(sessionDir, id);
    if (fs.existsSync(sessionPath)) {
        await fs.remove(sessionPath);
    }
}

function normalizePhoneNumber(input) {
    let phone = String(input || '').replace(/[^0-9]/g, '');

    if (phone.startsWith('00')) {
        phone = phone.slice(2);
    }

    if (phone.startsWith('0')) {
        const countryCode = String(config.defaultCountryCode || '').replace(/[^0-9]/g, '');
        if (!countryCode) {
            return {
                error: 'Enter your number with the country code (for example 255688164510), without a leading 0.'
            };
        }
        phone = countryCode + phone.replace(/^0+/, '');
    }

    if (phone.length < 10 || phone.length > 15) {
        return {
            error: 'Invalid phone number. Include the country code, for example 255688164510.'
        };
    }

    return { phone };
}

router.get('/', async (req, res) => {
    const sessionId = Date.now().toString(36) + Math.random().toString(36).substring(2);
    const sessionPath = path.join(sessionDir, sessionId);
    const normalized = normalizePhoneNumber(req.query.number);

    if (normalized.error) {
        return res.status(400).json({ error: normalized.error });
    }

    const phoneNumber = normalized.phone;
    let responseSent = false;
    let pairingRequested = false;
    let pairingCode = null;
    let opened = false;
    let finished = false;
    let sock = null;
    let pairingTimer = null;

    const respond = (status, payload) => {
        if (responseSent || res.headersSent) return;
        responseSent = true;
        res.status(status).json(payload);
    };

    const cleanup = async () => {
        if (finished) return;
        finished = true;
        if (pairingTimer) clearTimeout(pairingTimer);
        try {
            sock?.ws?.close();
        } catch {}
        await cleanAuthDir(sessionId);
    };

    console.log(`[PAIR] Generating for: ${phoneNumber}`);

    try {
        const {
            default: makeWASocket,
            useMultiFileAuthState,
            Browsers,
            delay,
            makeCacheableSignalKeyStore,
            fetchLatestBaileysVersion
        } = await import('baileys');

        const { version } = await fetchLatestBaileysVersion();
        const { state, saveCreds } = await useMultiFileAuthState(sessionPath);

        sock = makeWASocket({
            version,
            auth: {
                creds: state.creds,
                keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "fatal" }).child({ level: "fatal" }))
            },
            printQRInTerminal: false,
            logger: pino({ level: "fatal" }),
            browser: Browsers.macOS(config.webName),
            syncFullHistory: false,
            generateHighQualityLinkPreview: true,
            markOnlineOnConnect: true,
            connectTimeoutMs: 60000,
            keepAliveIntervalMs: 30000
        });

        sock.ev.on('creds.update', saveCreds);

        pairingTimer = setTimeout(async () => {
            if (!opened) {
                console.log(`[PAIR] Timed out waiting for ${phoneNumber}`);
                respond(504, { error: 'Pairing timed out. Please request a new code.' });
                await cleanup();
            }
        }, PAIRING_TIMEOUT_MS);

        sock.ev.on("connection.update", async (update) => {
            const { connection, lastDisconnect, qr } = update;

            if (qr && !pairingRequested && !state.creds.registered) {
                pairingRequested = true;

                for (let attempt = 1; attempt <= 3 && !pairingCode; attempt++) {
                    try {
                        pairingCode = await sock.requestPairingCode(phoneNumber);
                        console.log(`[PAIR] Code: ${pairingCode}`);
                        respond(200, { code: pairingCode });
                    } catch (error) {
                        console.error(`[PAIR] requestPairingCode attempt ${attempt} failed:`, error?.message || error);
                        if (attempt < 3) {
                            await delay(2000);
                        }
                    }
                }

                if (!pairingCode) {
                    respond(502, { error: 'Could not generate a pairing code. Please try again.' });
                    await cleanup();
                }
            }

            if (connection === "open") {
                opened = true;
                console.log(`[PAIR] ✅ Connected for ${phoneNumber}`);
                await delay(10000);

                let sessionData = null;
                let attempts = 0;
                const maxAttempts = 15;

                while (attempts < maxAttempts && !sessionData) {
                    try {
                        const credsPath = path.join(sessionPath, "creds.json");
                        if (fs.existsSync(credsPath)) {
                            const data = fs.readFileSync(credsPath);
                            if (data && data.length > 100) {
                                sessionData = data;
                                break;
                            }
                        }
                        await delay(3000);
                        attempts++;
                    } catch (readError) {
                        await delay(2000);
                        attempts++;
                    }
                }

                if (!sessionData) {
                    console.error("[PAIR] Session data was not saved");
                    await cleanup();
                    return;
                }

                try {
                    const compressedData = zlib.gzipSync(sessionData);
                    const base64Data = compressedData.toString('base64');
                    const fullSession = config.sessionPrefix + base64Data;

                    const userId = sock.user.id;

                    await sendButtons(sock, userId, {
                        title: `✨ ${config.webName.toUpperCase()} ✨`,
                        text: `✅ *Session Generated Successfully!*\n\n📌 *Session ID:*\n\`${fullSession}\`\n\n💡 Click below to copy or visit links`,
                        footer: `👨‍💻 By: ${config.companyName}`,
                        buttons: [
                            {
                                name: 'cta_copy',
                                buttonParamsJson: JSON.stringify({
                                    display_text: '📋 Copy Session ID',
                                    copy_code: fullSession
                                })
                            },
                            {
                                name: 'cta_url',
                                buttonParamsJson: JSON.stringify({
                                    display_text: '⭐ GitHub Repo',
                                    url: config.githubRepo
                                })
                            },
                            {
                                name: 'cta_url',
                                buttonParamsJson: JSON.stringify({
                                    display_text: '📢 WhatsApp Channel',
                                    url: config.whatsappChannel
                                })
                            }
                        ]
                    });

                    console.log(`[PAIR] Session sent with buttons to ${userId}`);
                    await delay(3000);
                } catch (sendError) {
                    console.error("Send error:", sendError);
                    const compressedData = zlib.gzipSync(sessionData);
                    const base64Data = compressedData.toString('base64');
                    const fullSession = config.sessionPrefix + base64Data;
                    await sock.sendMessage(sock.user.id, {
                        text: `✨ ${config.webName.toUpperCase()} ✨\n\n✅ Session Generated!\n\nSession ID:\n${fullSession}\n\nBy: ${config.companyName}`
                    });
                } finally {
                    await cleanup();
                }
            }

            if (connection === "close") {
                const statusCode = lastDisconnect?.error?.output?.statusCode;
                console.log(`[PAIR] Connection closed (${statusCode ?? 'unknown'}) for ${phoneNumber}`);

                if (!opened) {
                    if (!pairingCode && !responseSent) {
                        respond(502, { error: 'WhatsApp closed the connection. Please try again.' });
                    }
                    await cleanup();
                }
            }
        });
    } catch (err) {
        console.error("[PAIR] Error:", err);
        respond(500, { error: 'Service unavailable' });
        await cleanup();
    }
});

export default router;
