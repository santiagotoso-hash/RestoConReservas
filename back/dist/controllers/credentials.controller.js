"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCredential = exports.updateCredential = exports.createCredential = exports.getAllCredentials = void 0;
const getAllCredentials = (req, res) => {
    res.status(200).json({ message: "Get all credentials" });
};
exports.getAllCredentials = getAllCredentials;
const createCredential = (req, res) => {
    res.status(201).json({ message: "Create credential" });
};
exports.createCredential = createCredential;
const updateCredential = (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Update credential ${id}` });
};
exports.updateCredential = updateCredential;
const deleteCredential = (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Delete credential ${id}` });
};
exports.deleteCredential = deleteCredential;
