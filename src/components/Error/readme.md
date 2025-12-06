# PemissionDenied 
This is a functional component which can be wrapped around a child component and check user's accessibility for that page

## Purpose
The purpose of this component is to display a permission denied message to the user when they attempt to access a page or feature they do not have permission to access.

## Features
The PemissionDenied component displays a customizable message along with an illustration and a button to redirect the user to a different page.

## Getting Started
To use this component in a React application, follow these steps:

Copy the PemissionDenied component code and paste it into a file in your React project.
Import the PemissionDenied component into the file where you want to use it.
Pass the necessary props to the component, including title, text, image, buttonText, and handleButtonClick.

```bash
import { PemissionDenied } from './components/PemissionDenied'

function App() {
  return (
    <div>
      <PemissionDenied 
        title="Permission Denied"
        text="You do not have permission to access this page."
        image="path/to/image.jpg"
        buttonText="Go to Home Page"
        handleButtonClick={() => { window.location.href = '/' }}
      />
    </div>
  )
}

```

Props
The PemissionDenied component accepts the following props:

title (string, required): The title of the permission denied message.
text (string, required): The text of the permission denied message.
image (string, required): The path to the image that will be displayed along with the message.
buttonText (string, required): The text that will appear on the button that the user can click to redirect to a different page.
handleButtonClick (function, required): The function that will be called when the user clicks the button. This function should handle the redirection to a different page.