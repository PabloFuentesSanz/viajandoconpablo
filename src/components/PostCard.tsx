import { motion } from "framer-motion";
import "./PostCard.css";

interface PostCardProps {
  title: string;
  excerpt: string;
  imageUrl: string;
  imageAlt?: string;
  slug: string;
  country?: string;
  tags?: string[];
  featured?: boolean;
  index?: number;
}

export default function PostCard({
  title,
  excerpt,
  imageUrl,
  imageAlt = "",
  slug,
  country,
  tags = [],
  featured = false,
  index = 0,
}: PostCardProps) {
  return (
    <motion.article
      className={`post-card ${featured ? "post-card-featured" : ""}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <a href={`/blog/${slug}`} className="post-card-link">
        <div className="post-card-image">
          <img src={imageUrl} alt={imageAlt} />
          {featured && <span className="post-card-badge">Destacado</span>}
        </div>

        <div className="post-card-content">
          {country && <span className="post-card-country">{country}</span>}

          <h3 className="post-card-title">{title}</h3>
          <p className="post-card-excerpt">{excerpt}</p>

          {tags && tags.length > 0 && (
            <div className="post-card-tags">
              {tags.map((tag) => (
                <span key={tag} className="post-card-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <motion.span className="post-card-cta" whileHover={{ x: 5 }}>
            Leer más →
          </motion.span>
        </div>
      </a>
    </motion.article>
  );
}
