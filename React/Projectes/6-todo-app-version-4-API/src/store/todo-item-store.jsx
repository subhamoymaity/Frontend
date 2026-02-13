import React, { createContext, useState } from "react";

export const todoItemsContext = createContext([]);

/*  Also can give this  (That will give auto completion )
{todoItems[],
    addNewItem()=>{},
    deleteItem()=>{}
}

also can give -  []  only
*/
