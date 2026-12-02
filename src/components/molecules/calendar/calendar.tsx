import React, { useMemo, useState, useEffect } from 'react';
import {
  format,
  addDays,
  startOfWeek,
  eachDayOfInterval,
  endOfWeek,
  isSameDay,
  isToday,
  startOfDay,
  parseISO,
  differenceInMinutes,
  addMinutes,
  startOfMonth,
  endOfMonth,
  addMonths,
  isSameMonth,
  isBefore,
  isAfter
} from 'date-fns';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { ITCalendarProps, CalendarEvent } from './calendar.props';
import ITText from "@/components/atoms/text/text";
import { useITTranslation } from "@/i18n";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ----------------------------------------------------------------------
// Constants
// ----------------------------------------------------------------------

const DEFAULT_START_HOUR = 6; // 6 AM
const DEFAULT_END_HOUR = 22; // 10 PM

// ----------------------------------------------------------------------
// Component
// ----------------------------------------------------------------------

/**
 * Full-featured calendar and date picker with week/day/month views, event display, range selection, and drag-to-select.
 *
 * @example
 * <ITCalendar mode="month" onChange={(date) => console.log(date)} variant="primary" />
 *
 * @example
 * <ITCalendar
 *   mode="week"
 *   events={[{ id: "1", title: "Meeting", start: new Date(), end: new Date() }]}
 *   onEventClick={(evt) => console.log(evt)}
 * />
 */
export const ITCalendar: React.FC<ITCalendarProps> = ({
  events = [],
  mode: modeProp,
  onEventClick,
  onSlotClick,
  onSlotHover,
  onSelectRange,
  value,
  onChange,
  selectionMode = 'single',
  startDate,
  endDate,
  minDate,
  maxDate,
  className,
  variant = 'primary',
  resources,
  startHour = DEFAULT_START_HOUR,
  endHour = DEFAULT_END_HOUR,
  hourHeight = 80,
  hideToolbar = false,
  showNowTime = false,
}) => {
  const START_HOUR = startHour;
  const END_HOUR = endHour;
  const TIME_SLOTS = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i);
  const toPx = (minutes: number) => (minutes / 60) * hourHeight;
  const { t, dateLocale } = useITTranslation();
  // Determine mode: if onChange provided, assume picker (month) unless specialized
  const mode = modeProp || (onChange ? 'month' : 'week');
  
  const [currentDate, setCurrentDate] = useState(value || new Date());
  const [view, setView] = useState<'calendar' | 'years' | 'months'>('calendar');

  // Selection/Accent colors based on variant
  const getVariantStyles = () => {
    const v = variant || 'primary';
    return {
      '--calendar-selected-bg': `var(--color-${v})`,
      '--calendar-range-bg': `var(--color-${v}-50)`,
      '--calendar-today-bg': `var(--color-${v}-100)`,
      '--calendar-today-text': `var(--color-${v})`,
    } as React.CSSProperties;
  };

  // Sync internal state if value changes (for picker)
  useEffect(() => {
    if (value) setCurrentDate(value);
  }, [value]);

  // Shift the view year while keeping the day-of-month safe (clamped to target month).
  const shiftYear = (yearDelta: number) => {
    setCurrentDate((d) => {
      const year = d.getFullYear() + yearDelta;
      const daysInTarget = new Date(year, d.getMonth() + 1, 0).getDate();
      return new Date(year, d.getMonth(), Math.min(d.getDate(), daysInTarget));
    });
  };

  // Jump to a month of the currently viewed year (day-of-month clamped).
  const pickMonth = (monthIndex: number) => {
    setCurrentDate((d) => {
      const year = d.getFullYear();
      const daysInTarget = new Date(year, monthIndex + 1, 0).getDate();
      return new Date(year, monthIndex, Math.min(d.getDate(), daysInTarget));
    });
    setView('calendar');
  };

  // Navigation handlers
  const handleNext = () => {
    if (view === 'years') {
      setCurrentDate((d) => {
        const newDate = new Date(d);
        newDate.setFullYear(d.getFullYear() + 12);
        return newDate;
      });
    } else if (view === 'months') {
      shiftYear(1);
    } else if (mode === 'month') {
      setCurrentDate((d) => addMonths(d, 1));
    } else if (mode === 'day') {
      setCurrentDate((d) => addDays(d, 1));
    } else {
      setCurrentDate((d) => addDays(d, 7));
    }
  };

  const handlePrev = () => {
     if (view === 'years') {
      setCurrentDate((d) => {
        const newDate = new Date(d);
        newDate.setFullYear(d.getFullYear() - 12);
        return newDate;
      });
     } else if (view === 'months') {
      shiftYear(-1);
    } else if (mode === 'month') {
      setCurrentDate((d) => addMonths(d, -1));
    } else if (mode === 'day') {
      setCurrentDate((d) => addDays(d, -1));
    } else {
      setCurrentDate((d) => addDays(d, -7));
    }
  };
  
  const handleToday = () => {
    setCurrentDate(new Date());
    setView('calendar');
  };

  // ----------------------------------------------------------------------
  // Week / Day View Logic
  // ----------------------------------------------------------------------

  const viewDays = useMemo(() => {
    if (mode === 'day') {
        return [currentDate];
    }
    const start = startOfWeek(currentDate, { weekStartsOn: 1 });
    const end = endOfWeek(currentDate, { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentDate, mode]);

  const getEventStyle = (event: CalendarEvent) => {
    const start = typeof event.start === 'string' ? parseISO(event.start) : event.start;
    const end = typeof event.end === 'string' ? parseISO(event.end) : event.end;
    
    const startMinutes = start.getHours() * 60 + start.getMinutes();
    const dayStartMinutes = START_HOUR * 60;
    
    const duration = differenceInMinutes(end, start);
    
    return {
      top: `${toPx(startMinutes - dayStartMinutes)}px`,
      height: `${toPx(duration)}px`,
    };
  };

  const weekEvents = useMemo(() => {
    return events.filter(event => {
      const eventStart = typeof event.start === 'string' ? parseISO(event.start) : event.start;
      return viewDays.some(day => isSameDay(day, eventStart));
    });
  }, [events, viewDays]);


  // ----------------------------------------------------------------------
  // Month View Logic (Picker)
  // ----------------------------------------------------------------------

  const monthDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const isDateDisabled = (date: Date) => {
    if (minDate && isBefore(date, startOfDay(minDate))) return true;
    if (maxDate && isAfter(date, startOfDay(maxDate))) return true;
    return false;
  };

  const [dragStart, setDragStart] = useState<Date | null>(null);
  const [dragCurrent, setDragCurrent] = useState<Date | null>(null);
  const isDraggingRef = React.useRef(false);

  const handleMouseDown = (date: Date, e: React.MouseEvent) => {
      // Only enable drag if onSelectRange is provided
      if (!onSelectRange) return;
      // We do NOT stopPropagation here completely because we might want other things?
      // Actually for drag we probably want to claim it.
      e.stopPropagation(); 
      e.preventDefault(); // Prevent text selection
      
      isDraggingRef.current = false;
      setDragStart(date);
      setDragCurrent(date);
  };

  const handleMouseEnter = (date: Date) => {
      if (onSlotHover) {
          onSlotHover(date);
      }
      if (dragStart) {
          isDraggingRef.current = true;
          setDragCurrent(date);
      }
  };

  // This handles the end of the drag (assigned to container)
  const handleMouseUp = () => {
      if (dragStart && dragCurrent && onSelectRange && isDraggingRef.current) {
          // Normalize start/end
          let start = dragStart;
          let end = dragCurrent;
          if (isBefore(end, start)) {
              [start, end] = [end, start];
          }
          // End date should include the selected slot duration (add 30 mins)
          const finalEnd = addMinutes(end, 30);
          
          if (!isSameDay(start, finalEnd) && differenceInMinutes(finalEnd, start) > 0) {
              // Ensure we don't accidentally select across days if logic isn't robust
              // But currently `dragCurrent` comes from same view.
              // Just call it.
              onSelectRange(start, finalEnd);
          } else {
             onSelectRange(start, finalEnd);
          }
      }
      
      // We don't reset isDraggingRef.current here immediately if we want to block the subsequent click?
      // But clearing dragStart will be checked by onClick?
      // No, onClick checks !dragStart... but dragStart becomes null here.
      // So onClick needs to check isDraggingRef.
      
      setDragStart(null);
      setDragCurrent(null);
  };
  
  // ----------------------------------------------------------------------
  // Year View Data
  // ----------------------------------------------------------------------
  const startYear = currentDate.getFullYear() - 6;
  const years = Array.from({ length: 12 }, (_, i) => startYear + i);
  const months = Array.from({ length: 12 }, (_, i) => i);

  // ----------------------------------------------------------------------
  // Render
  // ----------------------------------------------------------------------

  return (
    <div 
        className={cn("flex flex-col h-full rounded-lg shadow-sm overflow-hidden select-none", className)}
        style={{
          backgroundColor: 'var(--it-calendar-bg, #ffffff)',
          border: '1px solid var(--it-calendar-border, #e2e8f0)',
          ...getVariantStyles(),
        }}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
            setDragStart(null);
            setDragCurrent(null);
        }}
    >
      
      {/* Header */}
      {!hideToolbar && <div 
        className="flex items-center justify-between px-2 py-2 border-b" 
        style={{ 
          backgroundColor: 'var(--it-calendar-bg, #ffffff)',
          borderBottomColor: 'var(--it-calendar-border, #e2e8f0)'
        }}
      >
        {view === 'years' ? (
          <ITText
              as="h2"
              className="text-sm font-bold select-none px-2 py-1"
              style={{ 
                color: 'var(--it-calendar-header-text, #1e293b)',
              }}
          >
            {`${years[0]} - ${years[years.length - 1]}`}
          </ITText>
        ) : (
          <div className="flex items-center">
            {view !== 'months' && (
              <button
                type="button"
                onClick={() => setView('months')}
                className="text-sm font-bold capitalize select-none px-2 py-1 rounded transition-colors"
                style={{ color: 'var(--it-calendar-header-text, #1e293b)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--it-calendar-header-hover, #f1f5f9)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {format(currentDate, 'MMMM', { locale: dateLocale })}
              </button>
            )}
            <button
              type="button"
              onClick={() => setView('years')}
              className="text-sm font-bold select-none px-2 py-1 rounded transition-colors"
              style={{ color: 'var(--it-calendar-header-text, #1e293b)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--it-calendar-header-hover, #f1f5f9)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {format(currentDate, 'yyyy')}
            </button>
          </div>
        )}
        <div className="flex items-center gap-1">
          <button 
            onClick={handlePrev} 
            type="button" 
            className="p-1.5 rounded-md transition-colors"
            style={{ color: 'var(--it-calendar-days-text, #334155)' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--it-calendar-header-hover, #f1f5f9)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <FaChevronLeft size={14} />
          </button>
          <button 
            onClick={handleToday} 
            type="button" 
            className="text-sm font-medium px-3 py-1.5 rounded-md transition-colors"
            style={{ color: 'var(--it-calendar-days-text, #334155)' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--it-calendar-header-hover, #f1f5f9)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <ITText as="span">{t("calendar.today")}</ITText>
          </button>
          <button 
            onClick={handleNext} 
            type="button" 
            className="p-1.5 rounded-md transition-colors"
            style={{ color: 'var(--it-calendar-days-text, #334155)' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--it-calendar-header-hover, #f1f5f9)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <FaChevronRight size={14} />
          </button>
        </div>
      </div>}

      {/* Content */}
      <div 
        className="flex-1 overflow-auto relative"
        style={{ backgroundColor: 'var(--it-calendar-bg, #ffffff)' }}
      >
        
        {view === 'years' ? (
              <div className="p-4 grid grid-cols-4 gap-2">
                  {years.map(year => (
                      <button
                          key={year}
                          type="button"
                          className={cn(
                              "h-10 rounded-md text-sm font-medium transition-colors border border-transparent",
                              year === currentDate.getFullYear() 
                                ? "bg-[var(--it-calendar-selected-bg)] text-[var(--it-calendar-selected-text)]" 
                                : "hover:bg-[var(--it-calendar-today-bg)] hover:text-[var(--it-calendar-today-text)]"
                          )}
                          style={{
                              color: year === currentDate.getFullYear() 
                                ? 'var(--it-calendar-selected-text, #ffffff)' 
                                : 'var(--it-calendar-days-text, #334155)'
                          }}
                          onClick={() => {
                              setCurrentDate((d) => {
                                  const newDate = new Date(d);
                                  newDate.setFullYear(year);
                                  return newDate;
                              });
                              setView('months');
                          }}
                      >
                          <ITText as="span">{year}</ITText>
                      </button>
                  ))}
              </div>
        ) : view === 'months' ? (
              <div className="p-4 grid grid-cols-4 gap-2">
                  {months.map(monthIndex => {
                      const isActive = monthIndex === currentDate.getMonth();
                      return (
                          <button
                              key={monthIndex}
                              type="button"
                              className={cn(
                                  "h-10 rounded-md text-sm font-medium transition-colors border border-transparent",
                                  isActive
                                    ? "bg-[var(--it-calendar-selected-bg)] text-[var(--it-calendar-selected-text)]"
                                    : "hover:bg-[var(--it-calendar-today-bg)] hover:text-[var(--it-calendar-today-text)]"
                              )}
                              style={{
                                  color: isActive
                                    ? 'var(--it-calendar-selected-text, #ffffff)'
                                    : 'var(--it-calendar-days-text, #334155)'
                              }}
                              onClick={() => pickMonth(monthIndex)}
                          >
                              <ITText as="span" className="capitalize">
                                  {format(new Date(2000, monthIndex, 1), 'MMM', { locale: dateLocale })}
                              </ITText>
                          </button>
                      );
                  })}
              </div>
        ) : mode === 'month' ? (
           <div className="p-4">
             {/* Weekday Headers */}
             <div className="grid grid-cols-7 mb-2">
                {Array.from({ length: 7 }, (_, i) =>
                  format(addDays(startOfWeek(currentDate, { weekStartsOn: 1 }), i), 'EEE', { locale: dateLocale })
                ).map(day => (
                  <ITText key={day} as="div" className="text-center text-xs font-semibold text-secondary-400 uppercase py-1">
                    {day}
                  </ITText>
                ))}
             </div>
             {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1">
                {monthDays.map((day) => {
                  const isDisabled = isDateDisabled(day);
                  const isCurrentMonth = isSameMonth(day, currentDate);
                  
                  // Selection logic
                  const isSelected = selectionMode === 'single' && value && isSameDay(day, value);
                  const isRangeStart = selectionMode === 'range' && startDate && isSameDay(day, startDate);
                  const isRangeEnd = selectionMode === 'range' && endDate && isSameDay(day, endDate);
                  const isInRange = selectionMode === 'range' && startDate && endDate && isAfter(day, startDate) && isBefore(day, endDate);
                  
                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => onChange && onChange(day)}
                      className={cn(
                        "h-10 w-full flex items-center justify-center rounded-md text-sm transition-colors relative",
                        "text-[var(--it-calendar-days-text)] hover:bg-[var(--it-calendar-today-bg)] hover:text-[var(--it-calendar-today-text)]",
                        !isCurrentMonth && "opacity-40",
                        isDisabled && "opacity-20 cursor-not-allowed",
                      )}
                      style={{
                        backgroundColor: isSelected || isRangeStart || isRangeEnd 
                          ? 'var(--it-calendar-selected-bg, #2563eb)' 
                          : isInRange 
                            ? 'var(--it-calendar-range-bg, #eff6ff)'
                            : isToday(day)
                              ? 'var(--it-calendar-today-bg, #eff6ff)'
                              : undefined,
                        color: isSelected || isRangeStart || isRangeEnd
                          ? 'var(--it-calendar-selected-text, #ffffff)'
                          : isToday(day)
                            ? 'var(--it-calendar-today-text, #2563eb)'
                            : undefined,
                        fontWeight: isSelected || isRangeStart || isRangeEnd || isToday(day) ? '700' : '400',
                      }}
                    >
                      <ITText as="span">{format(day, 'd')}</ITText>
                      
                      {/* Connection for range selection to make it look continuous */}
                      {selectionMode === 'range' && isRangeStart && endDate && (
                        <div className="absolute right-0 top-0 bottom-0 w-2 bg-[var(--it-calendar-range-bg)] -z-10" />
                      )}
                      {selectionMode === 'range' && isRangeEnd && startDate && (
                        <div className="absolute left-0 top-0 bottom-0 w-2 bg-[var(--it-calendar-range-bg)] -z-10" />
                      )}
                    </button>
                  );
                })}
              </div>
           </div>
        ) : (
          /* Week/Day View (Scheduler) */
          (() => {
            const byResource = mode === 'day' && !!resources?.length;
            const headerHeight = byResource ? 64 : 40;
            const columns = byResource
              ? resources!.map((r) => ({ key: r.id, day: viewDays[0], resource: r }))
              : viewDays.map((d) => ({ key: d.toISOString(), day: d, resource: undefined as undefined }));
            const now = new Date();
            const nowMinutes = now.getHours() * 60 + now.getMinutes();
            const nowVisible = nowMinutes >= START_HOUR * 60 && nowMinutes <= END_HOUR * 60;
            const slotDate = (day: Date, hour: number, minute: number) => {
              const d = new Date(day);
              d.setHours(hour, minute, 0, 0);
              return d;
            };
            return (
          <div className={cn("flex", mode === 'week' ? "min-w-[800px]" : byResource ? "w-full" : "w-full")} style={byResource ? { minWidth: `${64 + columns.length * 160}px` } : undefined}>
             {/* Time Sidebar */}
             <div 
               className="flex-none w-16 select-none"
               style={{
                 paddingTop: `${headerHeight}px`,
                 backgroundColor: 'var(--it-calendar-header-hover, #f1f5f9)',
                 borderRight: '1px solid var(--it-calendar-border, #e2e8f0)',
               }}
             >
               {TIME_SLOTS.map((hour) => (
                 hour < END_HOUR && (
                   <div key={hour} className="relative text-right pr-2" style={{ height: `${hourHeight}px` }}>
                      <ITText as="span" className="text-xs text-slate-400 dark:text-slate-500 inline-block pt-1">
                        {format(new Date().setHours(hour, 0), 'HH:mm')}
                      </ITText>
                   </div>
                 )
               ))}
             </div>

            {/* Columns: one per day, or one per resource */}
            <div className="flex flex-1">
              {columns.map(({ key, day, resource }, colIndex) => (
                <div 
                  key={key} 
                  className={cn("flex-1 relative", byResource ? "min-w-[160px]" : "min-w-[120px]")}
                  style={{ borderRight: colIndex < columns.length - 1 || !byResource ? '1px solid var(--it-calendar-border, #e2e8f0)' : undefined }}
                >
                  
                  {/* Column Header */}
                  {resource ? (
                    <div
                      className="flex items-center gap-3 px-3 sticky top-0 z-10"
                      style={{
                        height: `${headerHeight}px`,
                        backgroundColor: 'var(--it-calendar-bg, #ffffff)',
                        borderBottom: '1px solid var(--it-calendar-border, #e2e8f0)',
                      }}
                    >
                      {resource.avatar}
                      <div className="min-w-0">
                        <ITText as="div" className="text-sm font-semibold truncate" style={{ color: 'var(--it-calendar-header-text, #1e293b)' }}>
                          {resource.title}
                        </ITText>
                        {resource.subtitle && (
                          <ITText as="div" className="text-xs truncate" style={{ color: 'var(--it-calendar-days-text, #334155)', opacity: 0.7 }}>
                            {resource.subtitle}
                          </ITText>
                        )}
                      </div>
                    </div>
                  ) : (
                  <div 
                    className="flex flex-col items-center justify-center sticky top-0 z-10"
                    style={{
                      height: `${headerHeight}px`,
                      backgroundColor: isToday(day) ? 'var(--it-calendar-today-bg, #eff6ff)' : 'var(--it-calendar-bg, #ffffff)',
                      borderBottom: '1px solid var(--it-calendar-border, #e2e8f0)',
                    }}
                  >
                    <ITText
                      as="span"
                      className="text-xs font-semibold uppercase"
                      style={{
                        color: isToday(day) ? 'var(--it-calendar-today-text, #2563eb)' : 'var(--it-calendar-days-text, #334155)',
                        opacity: isToday(day) ? 1 : 0.6,
                      }}
                    >
                      {format(day, 'EEE', { locale: dateLocale })}
                    </ITText>
                    <ITText
                      as="span"
                      className="text-sm font-bold w-6 h-6 flex items-center justify-center rounded-full mt-0.5"
                      style={{
                        color: isToday(day) ? 'var(--it-calendar-selected-text, #ffffff)' : 'var(--it-calendar-days-text, #334155)',
                        backgroundColor: isToday(day) ? 'var(--it-calendar-selected-bg, #2563eb)' : 'transparent',
                      }}
                    >
                      {format(day, 'd')}
                    </ITText>
                  </div>
                  )}

                  {/* Slots Grid */}
                  <div className="relative">
                    {TIME_SLOTS.map((hour) => (
                      hour < END_HOUR && (
                        <div 
                          key={hour} 
                          className="relative group"
                          style={{ height: `${hourHeight}px`, borderBottom: '1px dashed var(--it-calendar-border, #e2e8f0)' }}
                        >
                          {[0, 30].map((minute) => (
                           <div 
                            key={minute}
                            className={cn(
                              "absolute inset-x-0 border-b border-transparent hover:border-[var(--it-calendar-today-bg)] hover:bg-[var(--it-calendar-today-bg)] transition-colors cursor-pointer z-0",
                              minute === 0 ? "top-0" : "bottom-0"
                            )}
                             style={{ height: `${hourHeight / 2}px` }}
                             onMouseDown={(e) => handleMouseDown(slotDate(day, hour, minute), e)}
                             onMouseEnter={() => handleMouseEnter(slotDate(day, hour, minute))}
                             onClick={() => {
                               if (!isDraggingRef.current && onSlotClick) onSlotClick(slotDate(day, hour, minute), resource?.id);
                             }}
                           />
                          ))}
                        </div>
                      )
                    ))}
                    
                    {/* Selection Overlay */}
                    {!byResource && dragStart && dragCurrent && isSameDay(dragStart, day) && (
                         (() => {
                            let start = dragStart;
                            let end = dragCurrent;
                            if (isBefore(end, start)) [start, end] = [end, start];
                            const finalEnd = addMinutes(end, 30); // Visual end is end of slot

                            const startMinutes = start.getHours() * 60 + start.getMinutes();
                            const top = toPx(startMinutes - START_HOUR * 60);
                            const height = toPx(differenceInMinutes(finalEnd, start));

                             return (
                                 <div 
                                     className="absolute left-1 right-1 bg-[var(--it-calendar-selected-bg)]/30 border border-[var(--it-calendar-selected-bg)] rounded z-10 pointer-events-none"
                                     style={{ top: `${top}px`, height: `${height}px` }}
                                 />
                             );
                         })()
                    )}

                    {/* Events */}
                    {weekEvents
                      .filter((event) => isSameDay(typeof event.start === 'string' ? parseISO(event.start) : event.start, day))
                      .filter((event) => !resource || event.resourceId === resource.id)
                      .map((event) => {
                        const style = getEventStyle(event);
                        const custom = !!event.className && !event.color;
                        return (
                          <div
                            key={event.id}
                             className={cn(
                               "absolute left-1 right-1 rounded px-2 py-1 text-xs cursor-pointer hover:brightness-110 transition-all shadow-sm overflow-hidden z-20",
                               !custom && "border-l-4",
                               !event.color && !custom && "bg-[var(--it-calendar-today-bg)] text-[var(--it-calendar-today-text)] border-[var(--it-calendar-selected-bg)]",
                               event.className
                             )}
                            style={{ 
                              top: style.top, 
                              height: style.height,
                              backgroundColor: event.color ? `${event.color}20` : undefined,
                              borderColor: event.color,
                              color: event.color ? event.color : undefined
                             }}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onEventClick) onEventClick(event);
                            }}
                          >
                            <ITText as="div" className="font-semibold truncate">{event.title}</ITText>
                            <ITText as="div" className="opacity-80 truncate">
                              {event.subtitle ?? `${format(typeof event.start === 'string' ? parseISO(event.start) : event.start, 'HH:mm')} - ${format(typeof event.end === 'string' ? parseISO(event.end) : event.end, 'HH:mm')}`}
                            </ITText>
                          </div>
                        );
                      })}

                    {/* Current Time Line */}
                    {isToday(day) && nowVisible && (
                      <div 
                        className="absolute left-0 right-0 border-t-2 border-danger-500 z-30 pointer-events-none"
                        style={{ top: `${toPx(nowMinutes - START_HOUR * 60)}px` }}
                      >
                        {(!byResource || colIndex === 0) && <div className="absolute -left-1.5 -top-1.5 w-3 h-3 bg-danger-500 rounded-full" />}
                        {showNowTime && (!byResource || colIndex === columns.length - 1) && (
                          <ITText as="span" className="absolute right-1 -top-2.5 rounded-full bg-danger-500 px-1.5 text-[10px] font-bold text-white leading-4">
                            {format(now, 'HH:mm')}
                          </ITText>
                        )}
                      </div>
                    )}
                  </div>

                </div>
              ))}
            </div>
          </div>
            );
          })()
        )}
      </div>
    </div>
  );
};

export default ITCalendar;
