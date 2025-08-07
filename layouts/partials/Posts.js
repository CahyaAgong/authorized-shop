import config from "@config/config.json";
import dateFormat from "@lib/utils/dateFormat";
import { humanize, slugify } from "@lib/utils/textConverter";
import Image from "next/image";
import Link from "next/link";

const Posts = ({ posts, className, authors }) => {
  const { summary_length } = config.settings;
  const { greeting, description, why_us, why_us_content, service_n_shipping, service_n_shipping_content } = config.site
  return (
    <div className={`row space-y-16 ${className}`}>
      <div>
        <h1 className="text-center text-3xl md:text-5xl">{greeting}</h1>
        <p className="text-center text-sm md:text-base mt-8">{description}</p>
      </div>

      {posts.map((post, i) => (
        <div
          key={`key-${i}`}
          className={i === 0 ? "col-12" : "col-12 sm:col-6"}
        >
          {post.frontmatter.image && (
            <Image
              className="rounded-lg aspect-square"
              src={post.frontmatter.image}
              alt={post.frontmatter.title}
              width={i === 0 ? "925" : "445"}
              height={i === 0 ? "475" : "230"}
              priority={i === 0 ? true : false}
            />
          )}
          <ul className="mb-4 mt-4 hidden flex-wrap items-center space-x-3 text-text">
            <li>
              {authors
                .filter((author) =>
                  post.frontmatter.authors
                    .map((author) => slugify(author))
                    .includes(slugify(author.frontmatter.title))
                )
                .map((author, i) => (
                  <Link
                    href={`/authors/${slugify(author.frontmatter.title)}`}
                    key={`author-${i}`}
                    className="flex items-center hover:text-primary"
                  >
                    {author.frontmatter.image && (
                      <Image
                        src={author.frontmatter.image}
                        alt={author.frontmatter.title}
                        height={50}
                        width={50}
                        className="mr-2 h-6 w-6 rounded-full"
                      />
                    )}
                    <span>{author.frontmatter.title}</span>
                  </Link>
                ))}
            </li>
            <li>{dateFormat(post.frontmatter.date)}</li>
            <li>
              <ul>
                {post.frontmatter.categories.map((category, i) => (
                  <li className="inline-block" key={`category-${i}`}>
                    <Link
                      href={`/categories/${slugify(category)}`}
                      className="mr-3 hover:text-primary"
                    >
                      &#9635; {humanize(category)}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
          <h3 className="mb-2 mt-5">
            {/* <Link href={`/${post.slug}`} className="block hover:text-primary">
            </Link> */}
            {post.frontmatter.title}
          </h3>
          <p className="text-text">
            {/* {post.content && post.content.slice(0, Number(summary_length))}... */}
            {post.content}
          </p>
        </div>
      ))}
      
      <div className="flex flex-col md:flex-row w-full">
        <div className="w-full md:w-1/2 p-4">
          <h3 className="text-2xl mb-2">{why_us}</h3>
          <ul>
            {why_us_content.map((item, index) => (
              <li key={index} className="list-disc ml-5">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full md:w-1/2 p-4">
          <h3 className="text-2xl mb-2">{service_n_shipping}</h3>
          <ul>
            {service_n_shipping_content.map((item, index) => (
              <li key={index} className="list-disc ml-5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Posts;
