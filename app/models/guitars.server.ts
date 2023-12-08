export async function getGuitars() {
    const request = await fetch(`${process.env.API_URL}/guitars/?populate=image`);
    const response = request.json();
    return response;
}