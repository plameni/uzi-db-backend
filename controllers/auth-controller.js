const accountRepository = require('../repositories/account-repository');
const userRepository = require('../repositories/account-repository');

class AuthController {
    async login(req, res) {
        try {
            const { username, password } = req.body;
            const userData = await userRepository.login(username, password);
            res.json(userData);
        } catch (error) {
            console.error('Greška prilikom prijave:', error);
            res.status(401).json({ error: error.message });
        }
    }

  
}

module.exports = new AuthController();