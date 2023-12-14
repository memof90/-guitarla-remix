import type {
  BlogsContentProps,
  BlogsDataProps,
} from "~/interfaces/blogs.interface";
import Blogs from "./blogs";

const GuitarListBlogs = ({ blog }: BlogsDataProps) => {
  return (
    <>
      <h2 className="heading">Blog</h2>
      <div className="blog">
        {blog.map((blog: BlogsContentProps) => (
          <Blogs key={blog.id} blog={blog} />
        ))}
      </div>
    </>
  );
};

export default GuitarListBlogs;
