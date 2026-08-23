"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const CATEGORIES = ["OPEN", "OBC", "SC", "ST", "SBC", "EWS", "VJ (A)", "NT (B)", "NT (C)", "NT (D)"]

const HSC_STREAMS = ["Science", "Commerce", "Arts", "Vocational"]

const DOCUMENTS = [
  "Aadhaar card",
  "SSC Marksheet",
  "HSC Marksheet",
  "Leaving Certificate",
  "Nationality Certificate",
  "Domicile Certificate",
  "Caste Certificate",
  "Non-Creamy Layer",
  "Medical Fitness",
  "Passport Photo",
]

const mobileRegex = /^[6-9]\d{9}$/

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Enter the full name as per Aadhaar." }),
  dob: z.string().min(1, { message: "Date of birth is required." }),
  gender: z.enum(["Female", "Male"], { required_error: "Please select a gender." }),
  category: z.string().min(1, { message: "Please select a category." }),
  mobile: z.string().regex(mobileRegex, { message: "Enter a valid 10-digit mobile number." }),
  email: z.string().email({ message: "Enter a valid email address." }).optional().or(z.literal("")),
  address: z.string().min(5, { message: "Please enter your full residential address." }),
  district: z.string().min(2, { message: "Please enter your district." }),
  state: z.string().min(2, { message: "Please enter your state." }),
  sscMarks: z.string().min(1, { message: "Please enter your SSC marks." }),
  hscStream: z.string().min(1, { message: "Please select your HSC stream." }),
  hscMarks: z.string().min(1, { message: "Please enter your HSC marks." }),
  passedEnglish: z.enum(["Yes", "No"], { required_error: "Please select an option." }),
  parentName: z.string().min(2, { message: "Please enter the parent/guardian's name." }),
  parentContact: z.string().regex(mobileRegex, { message: "Enter a valid 10-digit mobile number." }),
  documents: z.array(z.string()).default([]),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the admission terms and conditions.",
  }),
})

type FormValues = z.infer<typeof formSchema>

export function AdmissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      dob: "",
      gender: undefined,
      category: "",
      mobile: "",
      email: "",
      address: "",
      district: "",
      state: "Maharashtra",
      sscMarks: "",
      hscStream: "",
      hscMarks: "",
      passedEnglish: undefined,
      parentName: "",
      parentContact: "",
      documents: [],
      acceptTerms: false,
    },
  })

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true)
    try {
      const response = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })

      if (!response.ok) throw new Error("Failed to submit registration")

      toast.success("Registration submitted successfully! We'll be in touch soon.")
      form.reset()
    } catch (err) {
      console.error("Admission form error:", err)
      toast.error("Failed to submit registration. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
        <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 text-sm font-medium px-3 py-1 rounded-full">
          GNM Course
        </div>

        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold border-b border-border pb-2">Personal Information</h3>

          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name (as per Aadhaar) *</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="dob"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of Birth *</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gender *</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex gap-6 h-10 items-center"
                    >
                      <label className="flex items-center gap-2 text-sm font-normal cursor-pointer">
                        <RadioGroupItem value="Female" /> Female
                      </label>
                      <label className="flex items-center gap-2 text-sm font-normal cursor-pointer">
                        <RadioGroupItem value="Male" /> Male
                      </label>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {CATEGORIES.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobile Number (WhatsApp) *</FormLabel>
                  <FormControl>
                    <Input placeholder="10-digit mobile number" inputMode="numeric" maxLength={10} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="your.email@example.com" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Address Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold border-b border-border pb-2">Address Details</h3>

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Residential Address *</FormLabel>
                <FormControl>
                  <Input placeholder="House No, Building, Landmark, Area..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="district"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>District *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Satara" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State *</FormLabel>
                  <FormControl>
                    <Input placeholder="Maharashtra" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Educational Qualifications */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold border-b border-border pb-2">Educational Qualifications</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="sscMarks"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>SSC (10th) Total Marks (%) *</FormLabel>
                  <FormControl>
                    <Input placeholder="Percentage or CGPA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="hscStream"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>HSC (12th) Stream *</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your stream" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {HSC_STREAMS.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="hscMarks"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>HSC (12th) Total Marks (%) *</FormLabel>
                  <FormControl>
                    <Input placeholder="Percentage or CGPA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="passedEnglish"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Passed English in HSC? *</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex gap-6 h-10 items-center"
                    >
                      <label className="flex items-center gap-2 text-sm font-normal cursor-pointer">
                        <RadioGroupItem value="Yes" /> Yes
                      </label>
                      <label className="flex items-center gap-2 text-sm font-normal cursor-pointer">
                        <RadioGroupItem value="No" /> No
                      </label>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Parent / Guardian Details */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold border-b border-border pb-2">Parent / Guardian Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="parentName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Parent/Guardian Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter parent's full name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="parentContact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Parent Contact Number *</FormLabel>
                  <FormControl>
                    <Input placeholder="10-digit mobile number" inputMode="numeric" maxLength={10} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        {/* Available Documents */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold border-b border-border pb-2">Available Documents</h3>
          <p className="text-sm text-muted-foreground -mt-2">
            Select all the documents you currently have. You will need to bring
            originals for verification during admission.
          </p>

          <FormField
            control={form.control}
            name="documents"
            render={() => (
              <FormItem>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DOCUMENTS.map((doc) => (
                    <FormField
                      key={doc}
                      control={form.control}
                      name="documents"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(doc)}
                              onCheckedChange={(checked) => {
                                const current = field.value || []
                                field.onChange(
                                  checked
                                    ? [...current, doc]
                                    : current.filter((v) => v !== doc)
                                )
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">{doc}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="acceptTerms"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="font-normal">
                  By submitting this form, you agree to our admission terms and conditions.
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto bg-amber-800 hover:bg-amber-900 text-white"
        >
          {isSubmitting ? "Submitting..." : "Submit Admission Registration"}
        </Button>
      </form>
    </Form>
  )
}
