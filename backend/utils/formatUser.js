export const formatUser = (user) => {
    return {
        id: user._id.toString(),
        firstName: user.firstName,
        lastName: user.lastName,
        userName: user.userName,
        email: user.email,
        emailVerified: user.emailVerified,
        fullName: user.fullName,
        currency: user.currency,
        market: user.market
    };
};