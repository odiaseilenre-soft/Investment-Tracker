import User from "../models/User.js";
import AppError from "../utils/AppError.js";

export const updateUserProfile = async ({
    userId,
    firstName,
    lastName,
    userName
}) => {

    if (
        firstName === undefined &&
        lastName === undefined &&
        userName === undefined
    ) {
        throw new AppError(
            "Provide at least one field to update",
            400
        );
    }

    const user = await User.findById(userId);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    // Update only fields supplied by the user.
    if (firstName !== undefined) {
        user.firstName = firstName;
    }

    if (lastName !== undefined) {
        user.lastName = lastName;
    }

    if (userName !== undefined) {
        user.userName = userName;
    }

    await user.save();

    return user;
};


export const updateUserPreferences = async ({
    userId,
    currency,
    market
}) => {
    if (currency === undefined && market === undefined) {
    throw new AppError(
        "Provide at least one preference to update",
        400
    );
}

    const user = await User.findById(userId);

    if (!user) {
        throw new AppError("User not found", 404);
    }

    if (currency !== undefined) {
        user.currency = currency;
    }

    if (market !== undefined) {
        user.market = market;
    }

    await user.save();

    return user;
};
