import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { env } from '../config/env.js';

const isConfigured = Boolean(
  env.aws.accessKeyId && env.aws.secretAccessKey && env.aws.bucket
);

const s3 = isConfigured
  ? new S3Client({
      region: env.aws.region,
      credentials: {
        accessKeyId: env.aws.accessKeyId,
        secretAccessKey: env.aws.secretAccessKey,
      },
    })
  : null;

export const uploadToS3 = async (file, key) => {
  if (!s3) {
    const localUrl = `/uploads/${key}`;
    return { fileUrl: localUrl, fileKey: key };
  }

  await s3.send(
    new PutObjectCommand({
      Bucket: env.aws.bucket,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    })
  );

  const fileUrl = `https://${env.aws.bucket}.s3.${env.aws.region}.amazonaws.com/${key}`;
  return { fileUrl, fileKey: key };
};

export const deleteFromS3 = async (key) => {
  if (!s3 || !key) return;
  await s3.send(new DeleteObjectCommand({ Bucket: env.aws.bucket, Key: key }));
};
