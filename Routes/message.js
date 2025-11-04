/**
 * @swagger
 * tags:
 *   name: Messages
 *   description: Messages endpoints
 */

const express = require('express');
const router = express.Router();
const messageController = require('../Controllers/messageController');
const { authenticateUser } = require('../Middleware/Auth');

/**
 * @swagger
 * /message/send-message:
 *   post:
 *     summary: Send a new message
 *     security:
 *       - bearerAuth: []
 *     description: Sends a new message in a conversation
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - conversationId
 *               - content
 *             properties:
 *               conversationId:
 *                 type: string
 *               content:
 *                 type: string
 *               attachments:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Message sent successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Conversation not found
 */
router.post('/send-message',  messageController.sendMessage);

/**
 * @swagger
 * /message/delete-message/{messageId}:
 *   delete:
 *     summary: Delete a message
 *     security:
 *       - bearerAuth: []
 *     description: Deletes a specific message
 *     parameters:
 *       - in: path
 *         name: messageId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the message to delete
 *     responses:
 *       200:
 *         description: Message deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not message owner
 *       404:
 *         description: Message not found
 */
router.delete('/delete-message/:messageId',  messageController.deleteMessage);

/**
 * @swagger
 * /message/get-unread-message:
 *   get:
 *     summary: Get unread message count
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves the count of unread messages for the authenticated user
 *     responses:
 *       200:
 *         description: Unread message count
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   description: Number of unread messages
 *       401:
 *         description: Unauthorized
 */
router.get('/get-unread-message',  messageController.getUnreadMessageCount);

module.exports = router;