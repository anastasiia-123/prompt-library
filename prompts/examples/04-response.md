```javascript
const UserService = require('./UserService');
const db = require('./db');

jest.mock('./db');

describe('UserService Tests', () => {
    it('should return user if found', async () => {
        db.findById.mockResolvedValue({ id: 1, name: 'Anastasiia' });
        const user = await UserService.getUserById(1);
        expect(user.name).toBe('Anastasiia');
    });
});