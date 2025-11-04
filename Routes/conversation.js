/**
 * @swagger
 * tags:
 *   name: Conversations
 *   description: Conversations endpoints
 */

const express = require('express');
const router = express.Router();
const conversationController = require('../Controllers/conversationController');
const messageController = require('../Controllers/messageController');
const { authenticateUser } = require('../Middleware/Auth');

/**
 * @swagger
 * /conversation/create-converstation:
 *   post:
 *     summary: Create a new conversation
 *     security:
 *       - bearerAuth: []
 *     description: Creates a new conversation between users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - participants
 *             properties:
 *               participants:
 *                 type: array
 *                 items:
 *                   type: string
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Conversation created successfully
 *       401:
 *         description: Unauthorized
 */
router.post('/create-converstation',  conversationController.createConversation);

/**
 * @swagger
 * /conversation/get-user-converstation:
 *   get:
 *     summary: Get user's conversations
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves all conversations for the authenticated user
 *     responses:
 *       200:
 *         description: List of conversations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   participants:
 *                     type: array
 *                     items:
 *                       type: object
 *       401:
 *         description: Unauthorized
 */
router.get('/get-user-converstation',  conversationController.getUserConversations);

/**
 * @swagger
 * /conversation/get-converstation/{conversationId}:
 *   get:
 *     summary: Get a specific conversation
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves details of a specific conversation
 *     parameters:
 *       - in: path
 *         name: conversationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Conversation details
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Conversation not found
 */
router.get('/get-converstation/:conversationId',  conversationController.getConversation);

/**
 * @swagger
 * /conversation/delete-converstation/{conversationId}:
 *   delete:
 *     summary: Delete a conversation
 *     security:
 *       - bearerAuth: []
 *     description: Deletes a specific conversation
 *     parameters:
 *       - in: path
 *         name: conversationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Conversation deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Conversation not found
 */
router.delete('/delete-converstation/:conversationId',  conversationController.deleteConversation);

/**
 * @swagger
 * /conversation/get-conversation-messages/{conversationId}:
 *   get:
 *     summary: Get conversation messages
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves all messages in a conversation
 *     parameters:
 *       - in: path
 *         name: conversationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of messages
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Conversation not found
 */
router.get('/get-conversation-messages/:conversationId',  messageController.getConversationMessages);

/**
 * @swagger
 * /conversation/mark-read/{conversationId}:
 *   post:
 *     summary: Mark conversation messages as read
 *     security:
 *       - bearerAuth: []
 *     description: Marks all messages in a conversation as read
 *     parameters:
 *       - in: path
 *         name: conversationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Messages marked as read
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Conversation not found
 */
router.post('/mark-read/:conversationId',  messageController.markMessagesAsRead);

module.exports = router;