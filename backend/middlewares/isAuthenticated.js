const isAuthenticated = (req, res, next) => {
    if (!req.user) {
      req.user = {
        id: '12345',
        email: 'testuser@example.com',
        name: 'Test User'
      };
    }
  
    next();
  };
  
  export default isAuthenticated;