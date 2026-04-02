const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const s3 = new S3Client();

const signedS3URL = async (event, context) => {
    const filename = event.queryStringParameters.filename;
    const command = new PutObjectCommand({
        Key: `upload/${filename}`,
        Bucket: process.env.BUCKET,
    });
    const signedUrl = await getSignedUrl(s3, command, { expiresIn: 300 });
    return {
        statusCode: 200,
        body: JSON.stringify({ signedUrl }),
    };
};

module.exports = { signedS3URL };