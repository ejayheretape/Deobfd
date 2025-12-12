/**
 * v0 by Vercel.
 * @see https://v0.app/t/g83X1RD050l
 * Documentation: https://v0.app/docs#integrating-generated-code-into-your-nextjs-app
 */
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function Component() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-background">
      <div className="max-w-md w-full space-y-4 p-6 rounded-lg shadow-lg bg-card">
        <h1 className="text-2xl font-bold text-card-foreground">Deobfuscator</h1>
        <div className="flex items-center space-x-4">
          <label htmlFor="obfuscator" className="text-card-foreground">
            Obfuscator Type:
          </label>
          <Select id="obfuscator" className="flex-1">
            <SelectTrigger>
              <SelectValue placeholder="Select obfuscator" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="moonsec">MoonSec V3</SelectItem>
              <SelectItem value="luaobfuscator">luaobfuscator.com</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Textarea
          placeholder="Enter obfuscated code"
          className="w-full border border-input rounded-md p-2 text-card-foreground bg-card"
          rows={8}
        />
        <Button className="w-full">Deobfuscate</Button>
        <div className="border border-input rounded-md p-4 text-card-foreground bg-card">
          <h2 className="text-lg font-bold mb-2">Deobfuscated Code:</h2>
          <pre className="whitespace-pre-wrap break-words">// Deobfuscated code will be displayed here</pre>
        </div>
      </div>
    </div>
  )
}