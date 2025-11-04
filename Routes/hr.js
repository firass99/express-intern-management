/**
 * @swagger
 * tags:
 *   name: HR
 *   description: Hr endpoints
 */

const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const invitationController = require('../Controllers/HR/invitationController');
const { authenticateUser } = require('../Middleware/Auth');

const validateInvitation = [
    check('email', 'valid email is required').isEmail(),
    check('firstName', 'firstName is required').notEmpty(),
    check('lastName', 'last name is required').notEmpty(),
    check('role', 'role is  required').isIn(['employee', 'manager', 'hr'])
];

/**
 * @swagger
 * /hr/invite:
 *   post:
 *     summary: Invite a new employee
 *     security:
 *       - bearerAuth: []
 *     description: Sends an invitation to a new employee to join the system
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - firstName
 *               - lastName
 *               - role
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "employee@example.com"
 *               firstName:
 *                 type: string
 *                 example: "John"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *               role:
 *                 type: string
 *                 enum: [employee, manager, hr]
 *                 example: "employee"
 *     responses:
 *       200:
 *         description: Invitation sent successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Insufficient permissions
 */
router.post('/invite',  validateInvitation, invitationController.inviteEmployee);

module.exports = router;
