"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/contexts/language-context"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <Select value={language} onValueChange={(value: "en" | "id") => setLanguage(value)}>
        <SelectTrigger className="w-20 h-8 text-sm bg-transparent border-muted">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">EN</SelectItem>
          <SelectItem value="id">ID</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "id" : "en")}
      className="text-sm font-medium"
    >
      {language === "en" ? "🇮🇩 ID" : "🇺🇸 EN"}
    </Button>
  )
}
