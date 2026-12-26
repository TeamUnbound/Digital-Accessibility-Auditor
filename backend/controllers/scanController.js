const ScanWebsite = require("../scanner");

const scanWebsite = async (req, res) => {
    try {
        const { url } = req.body;

        // Check if URL is provided
        if (!url) {
            return res.status(400).json({
                success: false,
                message: "URL is required"
            });
        }

        // Validate URL
        let parsedURL;

        try {
            parsedURL = new URL(url);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Invalid URL format"
            });
        }

        if (!["http:", "https:"].includes(parsedURL.protocol)) {
            return res.status(400).json({
                success: false,
                message: "Only HTTP and HTTPS URLs are allowed"
            });
        }

      const result = await ScanWebsite(parsedURL.href);

res.status(200).json({
    success: true,
    message: "Website scanned successfully",
    url: parsedURL.href,
    data: result
});

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { scanWebsite };