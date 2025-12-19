// importando as dependências
const bip32 = require('bip32');
const bip39 = require('bip39');
const bitcoin = require('bitcoinjs-lib');

// Definindo a rede
const network = bitcoin.networks.testnet;

// Derivação HD (BIP49 Testnet)
const path = "m/49'/1'/0'/0";

let mnemonic = bip39.generateMnemonic();
const seed = bip39.mnemonicToSeedSync(mnemonic);

let root = bip32.fromSeed(seed, network);

// Conta e endereço
let account = root.derivePath(path);
let Node = account.derive(0).derive(0);

// ✅ BIP49 correto: P2SH(P2WPKH)
let btcAddress = bitcoin.payments.p2sh({
    redeem: bitcoin.payments.p2wpkh({
        pubkey: Node.publicKey,
        network: network
    }),
    network: network,
}).address;

console.log("Carteira gerada.");
console.log("Endereço: ", btcAddress);
console.log("Chave privada: ", Node.toWIF());
console.log("Seed: ", mnemonic);
