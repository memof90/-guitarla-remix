export async function getGuitars() {
    const request = await fetch(`${process.env.API_URL}/guitars/?populate=image`);
    const response = request.json();
    return await response;
}

export async function getGuitar(url: string | undefined) {
    const request = await fetch(`${process.env.API_URL}/guitars?filters[url]=${url}&populate=image`);
    const response = request.json();
    return await response;
}