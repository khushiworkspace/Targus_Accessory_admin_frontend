# useTableWrapperConfig
This is a custom React hook that returns a configuration object for a table wrapper component. The configuration object contains various properties and methods that are used to fetch, manipulate and display data in a table.




## Usage
To use this hook, import it into your component and call it with a URL that points to the backend/store where the data is stored. The hook will return a configuration object that you can pass to the table wrapper component.



## UsageProperties
The configuration object returned by the hook contains the following properties:


```sh
url: A string that represents the URL to the backend/store where the data is stored.
rows: An array of objects that represents the data to be displayed in the table.
columns: An array of objects that represents the columns in the table. Each object must contain a name property and can optionally contain renderHeader and renderCell functions that are used to customize the appearance of the header and cells.
loading: A boolean that indicates whether the data is being loaded from the backend/store.
loadingMessage: A string that represents the message to be displayed while the data is being loaded.
error: A boolean that indicates whether an error occurred while fetching or manipulating the data.
errorComponent: A React component that is displayed when an error occurs. The component must accept title, message, buttonTitle, image and onClick props.
mounted: A boolean that indicates whether the component is mounted.
handleGet: An async function that is used to fetch the data from the backend/store.
handleEdit: An async function that is used to edit an existing row of data in the backend/store.
handleDelete: An async function that is used to delete an existing row of data from the backend/store.
currentPage: A number that represents the current page of data being displayed in the table.
handlePageChange: A function that is called when the user clicks on a pagination button to change the current page.
perPage: A number that represents the number of rows to be displayed per page in the table.
handlePerPageChange: A function that is called when the user selects a new number of rows per page.
searchParams: A string that represents the search query used to filter the data.
handleSearch: A function that is called when the user submits a search query to filter the data.
searchComponent: A React component that is displayed when no data is found during a search. The component must accept title, message, buttonTitle and image props.
```