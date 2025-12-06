export type FilterOption = {
  label: string;
  value: string;
};

export type SubFilterConfig = {
  id: string;
  title: string;
  type: 'checkbox' | 'radio';
  collapsed?: boolean;
  options: FilterOption[] | string[];
  customRender?: boolean; // For special cases like Application Use
};

export type CategoryFilterConfig = {
  categoryId: string;
  categoryName: string;
  subFilters: SubFilterConfig[];
};

export type FilterState = Record<string, string[] | string | null>;

export type FilterConfigurations = Record<string, CategoryFilterConfig>;