export async function getCourse() {
    const request = await fetch(`${process.env.API_URL}/course?populate=image`);
    const response = request.json();
    return await response;
}