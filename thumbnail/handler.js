const { S3Client, GetObjectCommand, PutObjectCommand } = require('@aws-sdk/client-s3');
const Sharp = require('sharp');

const s3 = new S3Client();

const thumbnailGenerator = async (event, context) => {
  const sourceBucket = event.Records[0].s3.bucket.name;
  const key = decodeURIComponent(event.Records[0].s3.object.key.replace(/\+/g, ' '));

  const { Body } = await s3.send(new GetObjectCommand({ Bucket: sourceBucket, Key: key }));
  const imageBody = await Body.transformToByteArray();

  await resizeImage(imageBody, 50, 50);
  await resizeImage(imageBody, 100, 100);
  await resizeImage(imageBody, 200, 200);
};

const resizeImage = async (imageBody, width, height) => {
  const buffer = await Sharp(imageBody)
    .resize(width, height)
    .toBuffer();

  await s3.send(new PutObjectCommand({
    Bucket: process.env.BUCKET,
    Key: `resized/${width}x${height}-${Date.now()}.jpg`,
    Body: buffer
  }));
};

module.exports = { thumbnailGenerator };
