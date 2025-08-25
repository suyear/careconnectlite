import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function MobilePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>移动端原型</CardTitle>
        <CardDescription>这里是移动端应用的原型页面内容。</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center items-center h-96 bg-muted rounded-lg">
            <p className="text-muted-foreground">移动端页面内容待定。</p>
        </div>
      </CardContent>
    </Card>
  );
}
