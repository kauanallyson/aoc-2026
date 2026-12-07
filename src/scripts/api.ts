import { isOk } from "../utils/script";

const headers = {
    Cookie: `session=${Bun.env.SESSION}`,
};

export const fetchInput = async ({
    day,
    year,
}: {
    day: number;
    year?: number;
}) => {
    if (!year) {
        year = new Date().getFullYear();
    }
    const response = await fetch(
        `https://adventofcode.com/${year}/day/${day}/input`,
        {
            headers,
        },
    );
    await isOk(response);
    return response.text();
};
