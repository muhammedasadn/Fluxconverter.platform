import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Card } from "@/components/ui/Card";
import { BLOG_ARTICLES } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes, release updates, and guides for FluxConvert MediaConverter across Android and Desktop.",
};

export default function BlogPage() {
  return (
    <div className="pt-[65px]">
      <Section ariaLabel="Blog">
        <Container className="flex flex-col items-center gap-[48px]">
          <div className="flex flex-col items-center gap-[16px] text-center">
            <Eyebrow>Blog</Eyebrow>
            <h1 className="preset-section-h2">Insights &amp; updates</h1>
            <p className="preset-body-p max-w-[540px] text-white/60">
              Engineering notes, format guides, and release stories from the
              MediaConverter team.
            </p>
          </div>

          <div className="grid w-full grid-cols-3 gap-[18px] max-[1199.98px]:grid-cols-2 max-[809.98px]:grid-cols-1">
            {BLOG_ARTICLES.map((post) => (
              <Card
                key={post.slug}
                padding="compact"
                className="flex flex-col justify-between gap-[20px]"
              >
                <div className="flex flex-col gap-[12px]">
                  <div className="flex items-center justify-between preset-caption-p text-white/60">
                    <span className="text-[#4bd927]">{post.category}</span>
                    <span>
                      {post.date} · {post.readTime}
                    </span>
                  </div>
                  <h2 className="preset-quote-h4">{post.title}</h2>
                  <p className="preset-small-p text-white/60">{post.excerpt}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
