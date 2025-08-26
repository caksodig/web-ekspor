"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Send, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
    toast({
      title: "Message sent successfully!",
      description: "We'll get back to you within 24 hours.",
    })
  }

  if (isSubmitted) {
    return (
      <Card className="border-2 border-primary/20">
        <CardContent className="p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-2xl font-heading font-bold">Message Sent Successfully!</h3>
          <p className="text-muted-foreground">
            Thank you for your interest. Our team will review your message and get back to you within 24 hours.
          </p>
          <Button variant="outline" onClick={() => setIsSubmitted(false)} className="bg-transparent">
            Send Another Message
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 hover:border-primary/20 transition-colors">
      <CardHeader>
        <CardTitle className="text-2xl font-heading">Contact Form</CardTitle>
        <CardDescription>Tell us about your requirements and we'll provide a customized solution.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input id="firstName" name="firstName" required className="bg-muted/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input id="lastName" name="lastName" required className="bg-muted/50" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input id="email" name="email" type="email" required className="bg-muted/50" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Company Name</Label>
            <Input id="company" name="company" className="bg-muted/50" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="country">Country *</Label>
            <Select name="country" required>
              <SelectTrigger className="bg-muted/50">
                <SelectValue placeholder="Select your country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us">United States</SelectItem>
                <SelectItem value="uk">United Kingdom</SelectItem>
                <SelectItem value="de">Germany</SelectItem>
                <SelectItem value="fr">France</SelectItem>
                <SelectItem value="jp">Japan</SelectItem>
                <SelectItem value="sg">Singapore</SelectItem>
                <SelectItem value="au">Australia</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="productInterest">Product Interest</Label>
            <Select name="productInterest">
              <SelectTrigger className="bg-muted/50">
                <SelectValue placeholder="Select product of interest" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vanilla">Premium Vanilla</SelectItem>
                <SelectItem value="mangosteen">Fresh Mangosteen</SelectItem>
                <SelectItem value="both">Both Products</SelectItem>
                <SelectItem value="other">Other Products</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell us about your requirements, quantity needed, and any specific questions..."
              className="min-h-32 bg-muted/50"
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="newsletter" name="newsletter" />
            <Label htmlFor="newsletter" className="text-sm text-muted-foreground">
              I would like to receive updates about new products and special offers
            </Label>
          </div>

          <Button type="submit" size="lg" className="w-full text-lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2" />
                Sending Message...
              </>
            ) : (
              <>
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
