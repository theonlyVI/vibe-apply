import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input";


export default function Home() {
  return (
    
    <main>
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm flex flex-row items-center">
        <h1 className="text-3xl md:text-5xl font-bold text-emerald-900 p-4">Elephant Apply</h1>
        <h2 className="">Apply like an Elephant</h2>
      </div>
      <div className="min-h-screen flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-emerald-50 relative">
          {/* This inner div creates the padding/margin effect */}
          <div className="absolute inset-10 md:inset-20">
            <Image 
              src="/eleimage.svg" 
              alt="image of elephant" 
              fill 
              priority
              className="object-contain" 
            />
          </div>
        </div>

        <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-6 lg: p-12">
            <Card className="w-[95%] max-w-[650px] aspect-[0.9/1] shadow-2xl border-emerald-50 rounded-[2.5rem] p-10 bg-teal-800 flex flex-col">
              <CardHeader>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="flex flex-col gap-6">
                    <div className="grid gap-2 text-white">
                      <Input 
                        id="joblink"
                        type="joblink"
                        placeholder="Enter Job"
                        className="placeholder:text-white"
                        required
                      />
                    </div>
                  </div>
                </form>
              </CardContent>
              <CardFooter className="flex-col gap-2">
                  <Button type="submit" className="w-full">
                    Login
                  </Button>
              </CardFooter>
              <Button className="mt-auto">Upload Resume</Button>
            </Card>
        </div>
      </div>
    </main>
  );
}
