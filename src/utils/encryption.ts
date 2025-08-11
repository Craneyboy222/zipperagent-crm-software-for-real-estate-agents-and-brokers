import crypto from 'crypto';

export const encryptText = (text: string, secret: string): string => {
    const cipher = crypto.createCipher('aes-256-ctr', secret);
    return cipher.update(text, 'utf8', 'hex') + cipher.final('hex');
};

export const decryptText = (encryptedText: string, secret: string): string => {
    const decipher = crypto.createDecipher('aes-256-ctr', secret);
    return decipher.update(encryptedText, 'hex', 'utf8') + decipher.final('utf8');
};