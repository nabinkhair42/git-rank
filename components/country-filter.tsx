"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Globe } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { CircleFlag } from "react-circle-flags"
import { countries } from "country-data-list"

interface Country {
  alpha2: string
  alpha3: string
  name: string
  emoji?: string
  status: string
  ioc: string
}

interface CountryFilterProps {
  value: string
  onChange: (value: string) => void
}

const countryOptions = countries.all.filter(
  (country: Country) =>
    country.emoji && country.status !== "deleted" && country.ioc !== "PRK"
)

export function CountryFilter({ value, onChange }: CountryFilterProps) {
  const [open, setOpen] = React.useState(false)

  const selectedCountry = value
    ? countryOptions.find((c: Country) => c.name === value)
    : null

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[160px] justify-between"
        >
            {selectedCountry ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 shrink-0">
                  <CircleFlag
                    countryCode={selectedCountry.alpha2.toLowerCase()}
                    height={16}
                    width={16}
                  />
                </div>
                <span className="truncate">{selectedCountry.name}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 shrink-0" />
                <span>Global</span>
              </div>
            )}
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0">
          <Command>
            <CommandInput placeholder="Search country..." />
            <CommandList>
              <CommandEmpty>No country found.</CommandEmpty>
              <CommandGroup>
                {/* Global option */}
                <CommandItem
                  value="Global"
                  onSelect={() => {
                    onChange("")
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      !value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <Globe className="mr-2 h-4 w-4" />
                  <span>Global</span>
                </CommandItem>

                {/* Country options */}
                {countryOptions
                  .filter((c: Country) => c.name && c.alpha2)
                  .map((country: Country) => (
                    <CommandItem
                      key={country.alpha2}
                      value={country.name}
                      onSelect={() => {
                        onChange(country.name)
                        setOpen(false)
                      }}
                      className="flex items-center"
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4 shrink-0",
                          value === country.name ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <div className="w-4 h-4 mr-2 shrink-0">
                        <CircleFlag
                          countryCode={country.alpha2.toLowerCase()}
                          height={16}
                          width={16}
                        />
                      </div>
                      <span className="truncate">{country.name}</span>
                    </CommandItem>
                  ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
    </Popover>
  )
}
