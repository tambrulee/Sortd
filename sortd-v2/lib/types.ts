export type Priority = "low" | "medium" | "high";
export type Energy = "low" | "medium" | "high";

export type Dream = {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
  cover?: ProjectCover;
};

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  order: number;

  goalId?: string;
  projectId?: string;

  priority?: Priority;
  energy?: Energy;

  availableFrom?: string;
  dueDate?: string;

  durationMinutes?: number;
  maxSessionMinutes?: number;

  earliestStartTime?: string;
  latestEndTime?: string;

  archivedAt?: string;

  scheduleContext?: ScheduleContext;
};

export type AdhocTask = {
  id: string;
  title: string;

  completed: boolean;

  estimatedMinutes?: number;

  priority?: "low" | "medium" | "high";
  energy?: "low" | "medium" | "high";

  context?: "personal" | "work";

  earliestStart?: string;
  latestEnd?: string;

  plannedDate?: string;
  blockUntil?: string;

  notes?: string;

  createdAt: string;
  order: number;
};

export type ProjectStatus =
  | "backlog"
  | "planned"
  | "active"
  | "paused"
  | "completed";

export type ProjectCover =
  | { source: "unsplash"; url: string; photographer: string; photographerUrl: string; unsplashId: string }
  | { source: "upload"; path: string };

export type SortdList = {
  cover?: ProjectCover;
  id: string;
  name: string;
  description?: string;

  status?: ProjectStatus;

  startDate?: string;
  targetDate?: string;

  goalId?: string;

  tasks: Task[];
  archivedTasks: Task[];
  createdAt: string;

  scheduleContext?: ScheduleContext;
  preferredPeriod?: SchedulePeriod;

  earliestStartTime?: string;
  latestEndTime?: string;
};

export interface Project {
  id: string;
  name: string;
  description?: string;

  status: ProjectStatus;

  startDate?: string;
  targetDate?: string;

  goalId?: string;
  createdAt: string;
}

export type GoalStatus = "active" | "paused" | "completed";

export interface Goal {
  cover?: ProjectCover;
  id: string;
  title: string;
  description?: string;
  dreamId?: string;
  status: GoalStatus;
  createdAt: string;
  
}

// Workspace structure for the Sortd app
export interface SortdWorkspace {
  version: 1;
  projects: Project[];
  tasks: Task[];
  goals: Goal[];
  dreams: Dream[];
  activeProjectId?: string;
}

export type AppView =
  | "overview"
  | "my-day"
  | "planner"
  | "upcoming"
  | "projects"
  | "routines"
  | "shopping"
  | "fitness"
  | "food"
  | "goals"
  | "dreams"
  | "settings";

// Routine and RoutineTask types for recurring tasks
export type RecurrenceUnit = "day" | "week" | "month";

export type RoutineTask = {
  id: string;
  title: string;
  order: number;
  myDayOrder?: number;

  interval: number;
  recurrenceUnit: RecurrenceUnit;
  nextDueDate: string;

  priority?: Priority;
  energy?: Energy;

  durationMinutes?: number;
  maxSessionMinutes?: number;

  earliestStartTime?: string;
  latestEndTime?: string;

  lastCompletedAt?: string;
  completionHistory: string[];

  active: boolean;
  createdAt: string;

  scheduleContext?: ScheduleContext;
  scheduleMode?: RoutineScheduleMode;
  fixedStartTime?: string;
};

export type Routine = {
  id: string;
  name: string;
  description?: string;
  tasks: RoutineTask[];
  createdAt: string;
  archived: boolean;
  scheduleMode?: RoutineScheduleMode;
  cover?: ProjectCover;
  fixedStartTime?: string;
};

//  ScheduledBlock type for representing scheduled tasks and routines in the calendar view

export type ScheduleContext = "work" | "personal" | "any";

export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export type DayAvailability = {
  enabled: boolean;
  wakeTime: string;
  bedTime: string;
  workStart?: string;
  workEnd?: string;
};

export type EnergyPattern = "morning" | "balanced" | "evening";

export type ScheduleSettings = {
  timeZone: string;
  planningHorizonDays: number;
  bufferMinutes: number;
  energyPattern?: EnergyPattern;
  days: Record<Weekday, DayAvailability>;
  annualLeave?: boolean;
};

export type ScheduledBlock = {
  id: string;
  sourceType: "task" | "routine" | "adhoc";
  sourceId: string;
  parentId: string;
  parentName: string;
  title: string;

  date: string;
  startTime: string;
  endTime: string;
  timeZone: string;

  durationMinutes: number;
  usedDefaultDuration: boolean;
  context: ScheduleContext;

  dueDate?: string;
  occurrenceDate?: string;

  sessionIndex?: number;
  totalDurationMinutes?: number;
  manuallyPlaced?: boolean;
  anchored?: boolean;
};

export type SchedulePeriod = "any" | "morning" | "afternoon" | "evening";

export type PlannerPeriod =
  | "morning"
  | "afternoon"
  | "evening";

export type PlannerOverride = {
  sourceType: "task" | "routine" | "adhoc";
  sourceId: string;
  parentId: string;

  // Important for routines:
  // identifies THIS occurrence, not the whole recurring task.
  occurrenceDate?: string;

  date: string;
  period: PlannerPeriod;

  manuallyPlaced: true;
  preferredStartTime?: string;
};

export type RoutineScheduleMode =
  | "flexible"
  | "anchored";

// Shopping list types for managing shopping items and categories

export type ShoppingCategory =
  | "food"
  | "household"
  | "health"
  | "beauty"
  | "clothing"
  | "garden"
  | "gifts"
  | "other";

export type ShoppingItem = {
  cover?: ProjectCover;
  id: string;
  title: string;
  quantity?: string;
  shop?: string;
  category: ShoppingCategory;
  estimatedCost?: number;
  purchased: boolean;
  order: number;
  createdAt: string;
  intent?: ShoppingIntent;
  plannedPurchaseDate?: string | null;
};

export type ShoppingList = {
  cover?: ProjectCover;
  id: string;
  name: string;
  items: ShoppingItem[];
  createdAt: string;
  archived: boolean;
};

export type ShoppingIntent = "need" | "want";

// Food and meal planning types for managing meals, ingredients, and meal plans

export type MealIngredient = {
  id: string;
  name: string;
  quantity?: string;
  aisle?: FoodAisle;
  estimatedPrice?: number;
};

export type FoodAisle = "Fruit & vegetables" | "Meat & poultry" | "Fish & seafood" | "Dairy & eggs" | "Bakery" | "Pasta, rice & grains" | "Tins & jars" | "Frozen" | "Herbs, spices & condiments" | "Drinks" | "Other";

export type MealType = "breakfast" | "lunch" | "dinner";

export type Meal = {
  id: string;
  name: string;

  mealType: MealType;

  defaultPortions: number;
  portionsAvailable: number;

  ingredients: MealIngredient[];
  cover?: ProjectCover;
  estimatedPrice?: number;

  prepMinutes?: number;
  cookMinutes?: number;

  notes?: string;
  createdAt: string;
};

export type MealPlanEntry = {
  id: string;
  date: string;
  mealId?: string;
  adhocTitle?: string;

  mealType: MealType;

  portions: number;
};

export type FoodShoppingItem = {
  id: string;
  title: string;
  quantity?: string;
  purchased: boolean;
  createdAt: string;
  aisle?: FoodAisle;
  estimatedPrice?: number;
};

export type FoodData = {
  meals: Meal[];
  mealPlan: MealPlanEntry[];
  shoppingList: FoodShoppingItem[];
};

// A task chosen for a particular day. Times are optional and never auto-shifted.
export type DailyPlanEntry = {
  id: string;
  sourceType: "task" | "routine" | "adhoc";
  sourceId: string;
  parentId: string;
  occurrenceDate?: string;
  title: string;
  parentName: string;
  date: string;
  order: number;
  startTime?: string;
  durationMinutes: number;
  context: ScheduleContext;
  completed?: boolean;
};

// Fitness: reusable exercises, named regimes and a recurring weekly plan.
export type FitnessMeasure = "weight" | "distance" | "duration" | "reps";
export type FitnessLibraryExercise = {
  id: string;
  name: string;
  category: string;
  measures: FitnessMeasure[];
  distanceUnit?: "km" | "m";
};
export type FitnessRegimeExercise = {
  id: string;
  exerciseId: string;
  sets?: number;
  reps?: number;
  weightKg?: number;
  distance?: number;
  durationMinutes?: number;
};
export type FitnessRegime = {
  id: string;
  name: string;
  exercises: FitnessRegimeExercise[];
  createdAt: string;
  category?: string;
  description?: string;
};
export type FitnessSession = {
  id: string; workoutId: string; workoutName: string; startedAt: string; completedAt?: string;
  exercises: { id: string; exerciseId: string; name: string; sets: { id: string; reps: number; weightKg: number; completed: boolean }[] }[];
};
export type FitnessData = {
  covers?: Record<string, ProjectCover>;
  exercises?: FitnessLibraryExercise[];
  regimes?: FitnessRegime[];
  weeklyPlan?: { day: number; regimeId: string }[];
  // Kept for backward compatibility with the previous Fitness prototype.
  workouts?: { id: string; name: string; description?: string; exercises: { id: string; name: string; sets: number; reps: number; weightKg: number }[]; createdAt: string }[];
  sessions?: FitnessSession[];
  schedule?: { date: string; workoutId: string }[];
  weeklyTarget?: number;
};

export type OverviewPins = { projects: string[]; goals: string[]; dreams: string[] };
