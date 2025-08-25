import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Stethoscope } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Stethoscope className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-bold text-primary">CareConnect Lite</CardTitle>
          <CardDescription>Your partner in healthcare coordination.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input id="mobile" type="tel" placeholder="Enter your mobile number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="otp">One-Time Password</Label>
              <Input id="otp" type="text" placeholder="Enter OTP" />
            </div>
          </div>
          <div className="mt-6">
            <Link href="/dashboard" passHref>
              <Button className="w-full" type="submit">Login</Button>
            </Link>
          </div>
          <div className="mt-4 text-center text-sm">
            <p className="text-muted-foreground">Don't have an account? <a href="#" className="text-primary hover:underline">Contact support</a></p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
