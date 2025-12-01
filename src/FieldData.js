export const staticFields = [
  {
    name: "firstName",
    label: "First Name",
    type: "string",
    operators: [
      "equals",
      "notEquals",
      "contains",
      "startsWith",
      "endsWith",
      "isEmpty",
      "isNotEmpty"
    ]
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "string",
    operators: [
      "equals",
      "notEquals",
      "contains",
      "startsWith",
      "endsWith",
      "isEmpty",
      "isNotEmpty"
    ]
  },
  {
    name: "age",
    label: "Age",
    type: "number",
    operators: [
      "equals",
      "notEquals",
      "greaterThan",
      "lessThan",
      "greaterOrEqual",
      "lessOrEqual"
    ]
  },
  {
    name: "email",
    label: "Email",
    type: "string",
    operators: [
      "equals",
      "notEquals",
      "contains",
      "startsWith",
      "endsWith"
    ]
  },
  {
    name: "technology",
    label: "Technology",
    type: "string",
    operators: [
      "equals",
      "notEquals",
      "contains",
      "startsWith",
      "endsWith",
      "isEmpty",
      "isNotEmpty"
    ]
  },
  {
    name: "isActive",
    label: "Is Active",
    type: "boolean",
    operators: ["equals"]
  },
  {
    name: "birthDate",
    label: "Birth Date",
    type: "date",
    operators: ["equals", "notEquals", "before", "after"]
  }
];

export const opertorlabels = {
  equals: '=',
  notEquals: '≠',
  contains: 'contains',
  startsWith: 'starts with',
  endsWith: 'ends with',
  greaterThan: '>',
  lessThan: '<',
  greaterOrEqual: '≥',
  lessOrEqual: '≤',
  isEmpty: 'is empty',
  isNotEmpty: 'is not empty',
  before: 'before',
  after: 'after'
};
