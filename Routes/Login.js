/**
 * @swagger
 * tags:
 *   name: Login
 *   description: Login endpoints
 */


const express = require('express');
const router = express.Router();
const LoginController = require('../Controllers/Login');
const { authenticateUser } = require('../Middleware/Auth');

/**
 * @swagger
 * /auth/google/Login:
 *   get:
 *     summary: Redirects to Google for OAuth login
 *     description: Initiates the Google authentication flow.
 *     responses:
 *       302:
 *         description: A redirect to the Google login page.
 */
router.get('/google/Login', LoginController.LoginWithgoogle);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Authenticate a user with username and password
 *     description: Logs in a user and returns an authentication token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: mysecretpassword
 *     responses:
 *       200:
 *         description: Authentication successful, returns token.
 *       401:
 *         description: Invalid credentials.
 */
router.post('/login', LoginController.login);



/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Authenticate a user with username and password
 *     description: Logs in a user and returns an authentication token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: mysecretpassword
 *     responses:
 *       200:
 *         description: Authentication successful, returns token.
 *       401:
 *         description: Invalid credentials.
 */
router.post('/register', LoginController.register);

/**
 * @swagger
 * /auth/verify:
 *   get:
 *     summary: Verify a user's authentication token
 *     security:
 *       - bearerAuth: []
 *     description: Verifies the validity of the provided JWT token in the Authorization header.
 *     responses:
 *       200:
 *         description: Token is valid.
 *       401:
 *         description: Unauthorized, token is missing or invalid.
 */
router.get('/verify',  LoginController.verifyToken);

module.exports = router;
