## Table View Component

The TableView component is a customizable and responsive UI component for displaying tabular data in a user-friendly way. 

## Feature

1. Customizable appearance and styling options
2. Integration with data sources such as APIs
3. consist search field with debouncing
4. Support for edit/delete and active/inactive
5. Built-in pagination and per Page record selection


## Usage

```sh
rows: An array of objects representing the data rows to display in the table. Each object should have properties that match the column names.
columns: An array of strings representing the column names to display in the table header.
showPagination: A boolean flag indicating whether to display pagination controls at the bottom of the table. Defaults to false.
showSearch: A boolean flag indicating whether to display a search bar at the top of the table. Defaults to false.
showPerPage: A boolean flag indicating whether to display a dropdown for selecting the number of items to display per page. Defaults to false.
onPageChange: A callback function that will be called when the user changes pages using the pagination controls. The function should accept one argument, the new page number.
handleSearchParams: A callback function that will be called when the user enters a search query in the search bar. The function should accept one argument, the search query string.
onPerPageChange: A callback function that will be called when the user selects a new number of items per page. The function should accept one argument, the new number of items per page.
isLoading: A boolean flag indicating whether the table data is currently being loaded. If true, a loading spinner will be displayed instead of the table.
isMounted: A boolean flag indicating whether the component is currently mounted. If false, the component will not render anything.
loadingMessage: A string to display next to the loading spinner when isLoading is true. Defaults to "Loading...".
searchComponent: A custom React component to replace the default search bar. If provided, the component should accept a handleSearchParams prop, which will be called when the user enters a search query.
```


for more details contact: Shejal Agrawal




