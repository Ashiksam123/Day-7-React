import React from "react";
import ClickButton from "./components/ClickButton";
import ButtonClick from "./components/ButtonClick";
import FunctionBinding from "./components/FunctionBinding";
import EventObject from "./components/EventObject";
import GreetingButton from "./components/GreetionButton";
import InputChange from "./components/InputChange";
import FormSubmit from "./components/FormSubmit";
import PreventDefault from "./components/PreventDefault";
import ToggleVisibility from "./components/ToogleVisibility";
import MouseOverButton from "./components/MouseOverButton";
import DisableButton from "./components/DisableButton";
import ClickCounter from "./components/ClickCounter";
import NameForm from "./components/NameForm";
import ShowHideParagraph from "./components/ShowHideParagraph";
import DisableAfterClick from "./components/DisableAfterClick";

function App() {
  return (
    <>
    <div>
      <ClickButton /><br /><br />
      <ButtonClick /><br /><br />
      <FunctionBinding />
    </div><br />
    <div>
      <EventObject />
    </div><br />
    <div><GreetingButton /></div><br />
    <div><InputChange /></div>
    <div><FormSubmit /></div><br />
    <div><PreventDefault /></div><br />
    <div><ToggleVisibility /></div><br />
    <div><MouseOverButton /></div><br />
    <div><DisableButton /></div><br />
    <div><ClickCounter /></div><br />
    <div><NameForm /></div><br />
    <div><ShowHideParagraph /></div><br />
    <div><DisableAfterClick /></div>
    </>
  );
}

export default App;
