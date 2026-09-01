import crypto from 'crypto'

// Generate a hash and salt for a new user password
export function hashPassword(password:string) {
    // Create a random 16-byte salt
    const salt = crypto.randomBytes(16).toString('hex');
    
    // Hash the password with PBKDF2 (10,000 iterations, 64-byte key length, sha512)
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    
    return { salt, hash };
}

// Verify a login attempt by comparing hashes
export function verifyPassword(suppliedPassword: string, storedSalt:string, storedHash:string) {
    const hashVerify = crypto.pbkdf2Sync(suppliedPassword, storedSalt, 10000, 64, 'sha512').toString('hex');
    return crypto.timingSafeEqual(Buffer.from(hashVerify, 'hex'), Buffer.from(storedHash, 'hex'));
}

