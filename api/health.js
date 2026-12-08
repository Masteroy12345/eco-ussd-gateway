export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    service: 'eco-ussd-gateway',
    shortcode: '*123#',
    appwriteEndpoint: process.env.APPWRITE_ENDPOINT || 'https://appwrite.kernelforge.codes/v1',
    appwriteProjectId: process.env.APPWRITE_PROJECT_ID || '6b0e8422001e741bee56',
    screensSupported: 60,
  });
}
