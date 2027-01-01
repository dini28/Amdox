// Overlay what the user told us at sign-up on top of the sample profile
const withKnownValues = (defaults, known) => ({
    ...defaults,
    ...Object.fromEntries(Object.entries(known).filter(([, value]) => value))
});

export const seekerProfileFor = (user, defaults) => withKnownValues(defaults, {
    name: user?.name,
    email: user?.email,
    headline: user?.headline,
    location: user?.location,
    phone: user?.phone,
    about: user?.bio
});

export const companyProfileFor = (user, defaults) => withKnownValues(defaults, {
    name: user?.companyName,
    about: user?.description,
    location: user?.headquarters,
    website: user?.website?.replace(/^https?:\/\//, '')
});
