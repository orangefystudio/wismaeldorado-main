import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3.5 bg-card text-foreground", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-3.5",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-heading font-semibold text-foreground tracking-tight",
        nav: "space-x-1 flex items-center",
        nav_button:
          "inline-flex items-center justify-center h-8 w-8 rounded-lg border border-border bg-background text-foreground/75 hover:bg-secondary hover:text-foreground transition-colors p-0",
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell:
          "text-muted-foreground rounded-md w-9 font-medium text-[0.75rem] uppercase tracking-wider",
        row: "flex w-full mt-1.5",
        cell: "h-9 w-9 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
        day: "inline-flex items-center justify-center h-9 w-9 p-0 font-normal rounded-lg text-sm text-foreground hover:bg-secondary hover:text-foreground transition-colors aria-selected:opacity-100",
        day_range_end: "day-range-end",
        day_selected:
          "bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground rounded-lg shadow-sm",
        day_today:
          "border border-[#C59B33] text-primary font-semibold bg-[#C59B33]/10 rounded-lg",
        day_outside:
          "day-outside text-muted-foreground/50 opacity-50 aria-selected:bg-primary/40 aria-selected:text-primary-foreground",
        day_disabled: "text-muted-foreground/40 opacity-40 cursor-not-allowed hover:bg-transparent",
        day_range_middle: "aria-selected:bg-secondary aria-selected:text-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: () => <ChevronLeft className="h-4 w-4" />,
        IconRight: () => <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
