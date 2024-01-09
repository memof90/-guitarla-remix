import type { CoursesProps } from "~/interfaces/courses.interface";

declare module 'react' {
  interface StyleHTMLAttributes<T> extends React.HTMLAttributes<T> {
    tsx?: string;
    global?: boolean;
  }
}

const Course = ({ attributes }: CoursesProps) => {
  const { content, image, tittle } = attributes;

  return (
    <section className="curso">
        <style tsx="true">
        {`
            .curso {
                background-image: linear-gradient(to right, rgb(0 0 0 / .65), rgb(0 0 0 / .7)), url(${image.data.attributes.url})
            }
        `}
        </style>
      <div className="contenedor curso-grid">
        <div className="contenido">
            <h2 className="heading">{tittle}</h2>
            <p className="texto">{content}</p>
        </div>
      </div>
    </section>
  );
};

export default Course;
