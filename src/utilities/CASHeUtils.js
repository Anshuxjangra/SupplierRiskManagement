import { KeySharp } from '@mui/icons-material';
import React, { useState } from 'react';

function checkEncription(...keys) {
    const results = [];

    keys.forEach((key) => {
        const encoded = btoa(key);
        const decoded = atob(encoded);

        console.log(`Key: ${key}\nEncoded: ${encoded}\nDecoded: ${decoded}`);

        results.push({
            original: key,
            encoded: encoded,
            decoded: decoded
        });
    });

    // Optional: Alert summary of all
    // alert(results.map(r => `Key: ${r.original}\nEncoded: ${r.encoded}\nDecoded: ${r.decoded}`).join('\n\n'));

    return results;
}



// function checkEncription(key) {
//     debugger
//     alert("I am working from utilities with key: " + key);
//     // This will work. It will print:
// // Encoded string: [aGVsbG8=]
// const asciiStringEncoded = btoa(asciiString);
// console.log(`Encoded string: [${asciiStringEncoded}]`);

// // This will work. It will print:
// // Decoded string: [hello]
// const asciiStringDecoded = atob(asciiStringEncoded);
// console.log(`Decoded string: [${asciiStringDecoded}]`);
// }
// const asciiString = 'hello';



export default checkEncription;
// Utility functions for encryption and decryption
// const getEncryptedText = async (text, isHEX) => {
//     console.log('data to encrypt:', text);

//     // Convert the text to a Uint8Array (ArrayBuffer)
//     const encoder = new TextEncoder();
//     const dataBuffer = encoder.encode(text);

//     // AES-GCM requires a random 96-bit IV
//     const iv = window.crypto.getRandomValues(new Uint8Array(12)); // 12 bytes = 96 bits

//     // Create a key from your secret key (assumed here as a string for simplicity)
//     const key = 'MySecretKey1234567890'; // Replace with your actual secret key
//     const keyData = new TextEncoder().encode(key); // Convert string key to byte array

//     // Import the key (AES-GCM mode)
//     const encryptionKey = await crypto.subtle.importKey(
//         'raw', // Raw key format
//         keyData, // The actual key data
//         { name: 'AES-GCM' }, // AES-GCM mode
//         false, // The key is not extractable
//         ['encrypt', 'decrypt'] // This key will be used for encryption and decryption
//     );

//     // Encrypt the data using AES-GCM
//     const encryptedBuffer = await crypto.subtle.encrypt(
//         { name: 'AES-GCM', iv: iv }, // Algorithm and IV
//         encryptionKey, // The encryption key
//         dataBuffer // The original data buffer to encrypt
//     );

//     // Convert encrypted buffer to Base64 or HEX
//     if (isHEX) {
//         return bufferToHex(new Uint8Array(encryptedBuffer)); // Return as HEX
//     } else {
//         return arrayBufferToBase64(encryptedBuffer); // Return as Base64
//     }
// };

// // Helper function to convert ArrayBuffer to Base64
// function arrayBufferToBase64(buffer) {
//     let binary = '';
//     const bytes = new Uint8Array(buffer);
//     for (let i = 0; i < bytes.byteLength; i++) {
//         binary += String.fromCharCode(bytes[i]);
//     }
//     return window.btoa(binary);
// }

// // Helper function to convert ArrayBuffer to HEX
// function bufferToHex(buffer) {
//     return Array.from(buffer)
//         .map(byte => byte.toString(16).padStart(2, '0'))
//         .join('');
// }

// // Decrypt the encrypted data (using AES-GCM)
// const getDecryptedText = async (encryptedText, isHEX) => {
//     console.log('text to decrypt:', encryptedText, "isHEX:", !!isHEX);

//     // Create a key from your secret key (same as used for encryption)
//     const key = 'MySecretKey1234567890'; // Replace with your actual secret key
//     const keyData = new TextEncoder().encode(key); // Converting string key to a byte array

//     // Import the key (AES-GCM mode)
//     const encryptionKey = await crypto.subtle.importKey(
//         'raw', // Raw key format
//         keyData, // The actual key data
//         { name: 'AES-GCM' }, // AES-GCM mode
//         false, // The key is not extractable
//         ['encrypt', 'decrypt'] // This key will be used for encryption and decryption
//     );

//     let encryptedBuffer;

//     // Convert encrypted text (HEX or Base64) to ArrayBuffer
//     if (isHEX) {
//         encryptedBuffer = hexToBuffer(encryptedText); // Convert from HEX to ArrayBuffer
//     } else {
//         encryptedBuffer = base64ToBuffer(encryptedText); // Convert from Base64 to ArrayBuffer
//     }

//     // Extract the IV (12 bytes for AES-GCM)
//     const iv = encryptedBuffer.slice(0, 12); // First 12 bytes are the IV
//     const encryptedData = encryptedBuffer.slice(12); // The rest is the encrypted data

//     // Decrypt the encrypted data
//     const decryptedBuffer = await crypto.subtle.decrypt(
//         { name: 'AES-GCM', iv: iv }, // The algorithm and IV
//         encryptionKey, // The encryption key
//         encryptedData // The encrypted data
//     );

//     // Convert decrypted buffer back to text (UTF-8)
//     const decoder = new TextDecoder();
//     const decryptedText = decoder.decode(decryptedBuffer);

//     console.log('decrypted:', decryptedText);
//     return decryptedText;
// };

// // Helper function to convert HEX to ArrayBuffer
// function hexToBuffer(hex) {
//     const length = hex.length / 2;
//     const buffer = new ArrayBuffer(length);
//     const view = new Uint8Array(buffer);
//     for (let i = 0; i < length; i++) {
//         view[i] = parseInt(hex.substr(i * 2, 2), 16);
//     }
//     return buffer;
// }

// // Helper function to convert Base64 to ArrayBuffer
// function base64ToBuffer(base64) {
//     const binary = window.atob(base64);
//     const buffer = new ArrayBuffer(binary.length);
//     const view = new Uint8Array(buffer);
//     for (let i = 0; i < binary.length; i++) {
//         view[i] = binary.charCodeAt(i);
//     }
//     return buffer;
// }

// // React Component
// const EncryptionDemo = () => {
//     const [originalText, setOriginalText] = useState('');
//     const [encryptedText, setEncryptedText] = useState('');
//     const [decryptedText, setDecryptedText] = useState('');

//     const handleEncrypt = async () => {
//         const encrypted = await getEncryptedText(originalText, true);
//         setEncryptedText(encrypted);
//     };

//     const handleDecrypt = async () => {
//         const decrypted = await getDecryptedText(encryptedText, true);
//         setDecryptedText(decrypted);
//     };

//     return (
//         <div>
//             <h1>Text Encryption/Decryption</h1>
//             <div>
//                 <input
//                     type="text"
//                     value={originalText}
//                     onChange={(e) => setOriginalText(e.target.value)}
//                     placeholder="Enter text to encrypt"
//                 />
//                 <button onClick={handleEncrypt}>Encrypt</button>
//             </div>
//             <div>
//                 <h2>Encrypted Text (HEX):</h2>
//                 <p>{encryptedText}</p>
//             </div>
//             <div>
//                 <button onClick={handleDecrypt}>Decrypt</button>
//             </div>
//             <div>
//                 <h2>Decrypted Text:</h2>
//                 <p>{decryptedText}</p>
//             </div>
//         </div>
//     );
// };

// export default EncryptionDemo;
