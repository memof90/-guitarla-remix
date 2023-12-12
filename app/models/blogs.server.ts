export async function getBlogs() {
    const request = await fetch(`${process.env.API_URL}/posts?populate=image`);
    const response = request.json();
    return await response;
}

export async function getBlog(url: string | undefined) {
    const request = await fetch(`${process.env.API_URL}/posts?filters[url]=${url}&populate=image`);
    const response = request.json();
    return await response;
}