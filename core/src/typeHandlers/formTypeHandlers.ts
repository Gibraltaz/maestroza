import {
  ElementName, ElementPath, pathToString, rootName,
  ElementData, rootTypeContainerName, typeElementName,
  TypeDeclaration, BuildElementDataCallback, 
  BuildElementDataFunction, BuildElementDataHelpers
} from '@maestroza/kernel';

import {
  componentTypePath,
  interactionTypeContainerName, interactionTypeContainerPath,
  fieldTypeContainerName, fieldTypeContainerPath,
  textFieldTypeName, passwordFieldTypeName
} from "../global.js";

const buildElementDataFunction: BuildElementDataFunction = async (
  elementName: ElementName,
  parentPath: ElementPath,
  params:Record<string, any>,
  _helpers: BuildElementDataHelpers
): Promise<ElementData> => {
  const value = params.value;
  // value can be null when value is unknown but it can not be undefined
  if (value === undefined)
    throw new Error(`Value of pin «${elementName}» of element «${pathToString(parentPath)}» is not defined`);
  return {
    value
  } as ElementData; 
};

const interactionTypeContainerDeclaration: TypeDeclaration = {
  elementName: interactionTypeContainerName,
  parentPath: componentTypePath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: true,
  isContainer: true,
  isVolatile: false,
  callbacks: [
    { name: BuildElementDataCallback, function: buildElementDataFunction }
  ]
};


const fieldTypeContainerDeclaration: TypeDeclaration = {
  elementName: fieldTypeContainerName,
  parentPath: interactionTypeContainerPath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: true,
  isContainer: true,
  isVolatile: false,
  callbacks: [
    { name: BuildElementDataCallback, function: buildElementDataFunction }
  ]
};


const textFieldTypeDeclaration: TypeDeclaration = {
  elementName: textFieldTypeName,
  parentPath: fieldTypeContainerPath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: false,
  isContainer: false,
  isVolatile: false,
  callbacks: [
    { name: BuildElementDataCallback, function: buildElementDataFunction }
  ]
};

const passwordFieldTypeDeclaration: TypeDeclaration = {
  elementName: passwordFieldTypeName,
  parentPath: fieldTypeContainerPath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: false,
  isContainer: false,
  isVolatile: false,
  callbacks: [
    {name: BuildElementDataCallback, function: buildElementDataFunction }
  ]
};

export {
  interactionTypeContainerDeclaration,
  fieldTypeContainerDeclaration,
  textFieldTypeDeclaration,
  passwordFieldTypeDeclaration
};
