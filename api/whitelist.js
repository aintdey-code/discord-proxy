const CHANNEL_ID = "1472325187977351372";

export default async function handler(req, res) {
    try {
        const response = await fetch(
            `https://discord.com/api/v10/channels/${CHANNEL_ID}/messages?limit=100`,
            {
                headers: {
                    Authorization: `Bot ${process.env.BOT_TOKEN}`,
                }
            }
        );

        if (!response.ok) {
            return res.status(response.status).json({ error: "Discord error" });
        }

        const data = await response.json();

        const whitelist = data.map(msg => msg.content.trim());

        res.status(200).json({ whitelist });

    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
}
