import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SproutLogo } from "@/components/brand/sprout-logo";

const COPY = [
  { lang: 'ja', href: '/ja', title: 'ページが見つかりません', body: 'お探しのページは存在しないか、移動した可能性があります。', cta: 'ホームに戻る' },
  { lang: 'zh-CN', href: '/zh', title: '页面不存在', body: '您要找的页面不存在或已被移动。', cta: '返回首页' },
  { lang: 'en', href: '/en', title: 'Page not found', body: 'The page you are looking for does not exist or may have moved.', cta: 'Back to home' },
] as const;

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="space-y-6 pt-8 pb-6">
          <SproutLogo size={56} className="mx-auto" />
          {COPY.map((c) => (
            <div key={c.lang} lang={c.lang} className="space-y-2">
              <h1 className="text-xl font-bold">{c.title}</h1>
              <p className="text-sm text-muted-foreground">{c.body}</p>
              <Link href={c.href} className="inline-block">
                <Button className="min-h-11">{c.cta}</Button>
              </Link>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
