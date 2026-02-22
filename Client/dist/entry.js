/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
System.register(["react","@kentico/xperience-admin-components"], function(__WEBPACK_DYNAMIC_EXPORT__, __system_context__) {
	var __WEBPACK_EXTERNAL_MODULE_react__ = {};
	var __WEBPACK_EXTERNAL_MODULE__kentico_xperience_admin_components__ = {};
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE_react__, "__esModule", { value: true });
	Object.defineProperty(__WEBPACK_EXTERNAL_MODULE__kentico_xperience_admin_components__, "__esModule", { value: true });
	return {
		setters: [
			function(module) {
				__WEBPACK_EXTERNAL_MODULE_react__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE_react__[key] = module[key];
				});
			},
			function(module) {
				__WEBPACK_EXTERNAL_MODULE__kentico_xperience_admin_components__["default"] = module["default"] || module;
				Object.keys(module).forEach(function(key) {
					__WEBPACK_EXTERNAL_MODULE__kentico_xperience_admin_components__[key] = module[key];
				});
			}
		],
		execute: function() {
			__WEBPACK_DYNAMIC_EXPORT__(
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/entry.tsx"
/*!***********************!*\
  !*** ./src/entry.tsx ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   PricingFeatureListFormComponent: () => (/* reexport safe */ _form_components_PricingFeatureListFormComponent__WEBPACK_IMPORTED_MODULE_0__.PricingFeatureListFormComponent)\n/* harmony export */ });\n/* harmony import */ var _form_components_PricingFeatureListFormComponent__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./form-components/PricingFeatureListFormComponent */ \"./src/form-components/PricingFeatureListFormComponent.tsx\");\n// Export all custom admin UI components.\n// The export name must follow the convention: {ComponentName}FormComponent\n// so that XbK resolves \"@dancinggoat/admin/PricingFeatureList\" to this export.\n\n\n//# sourceURL=webpack://admin/./src/entry.tsx?\n}");

/***/ },

/***/ "./src/form-components/PricingFeatureListFormComponent.tsx"
/*!*****************************************************************!*\
  !*** ./src/form-components/PricingFeatureListFormComponent.tsx ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   PricingFeatureListFormComponent: () => (/* binding */ PricingFeatureListFormComponent)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var _kentico_xperience_admin_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @kentico/xperience-admin-components */ \"@kentico/xperience-admin-components\");\n\n\nconst parseFeatures = json => {\n  try {\n    const parsed = JSON.parse(json || '[]');\n    return Array.isArray(parsed) ? parsed : [];\n  } catch {\n    return [];\n  }\n};\nconst PricingFeatureListFormComponent = props => {\n  const [features, setFeatures] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => parseFeatures(props.value));\n  const notify = updated => {\n    props.onChange?.(JSON.stringify(updated));\n  };\n  const updateField = (index, field, val) => {\n    const updated = features.map((f, i) => i === index ? {\n      ...f,\n      [field]: val\n    } : f);\n    setFeatures(updated);\n    notify(updated);\n  };\n  const addRow = () => {\n    const updated = [...features, {\n      key: '',\n      value: ''\n    }];\n    setFeatures(updated);\n    notify(updated);\n  };\n  const removeRow = index => {\n    const updated = features.filter((_, i) => i !== index);\n    setFeatures(updated);\n    notify(updated);\n  };\n  const readOnly = props.editMode === _kentico_xperience_admin_components__WEBPACK_IMPORTED_MODULE_1__.FormEditMode.ReadOnly || props.editMode === _kentico_xperience_admin_components__WEBPACK_IMPORTED_MODULE_1__.FormEditMode.Disabled;\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(_kentico_xperience_admin_components__WEBPACK_IMPORTED_MODULE_1__.FormItemWrapper, {\n    label: props.label,\n    explanationText: props.explanationText,\n    invalid: props.invalid,\n    validationMessage: props.validationMessage,\n    markAsRequired: props.required,\n    labelIcon: props.tooltip ? 'xp-i-circle' : undefined,\n    labelIconTooltip: props.tooltip,\n    editMode: props.editMode\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"div\", {\n    style: {\n      width: '100%'\n    }\n  }, features.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"table\", {\n    style: tableStyle\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"thead\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"tr\", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"th\", {\n    style: thStyle\n  }, \"Feature\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"th\", {\n    style: thStyle\n  }, \"Value\"), !readOnly && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"th\", {\n    style: {\n      ...thStyle,\n      width: '36px'\n    }\n  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"tbody\", null, features.map((f, i) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"tr\", {\n    key: i,\n    style: trStyle\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"td\", {\n    style: tdStyle\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"input\", {\n    type: \"text\",\n    value: f.key,\n    disabled: readOnly,\n    onChange: e => updateField(i, 'key', e.target.value),\n    placeholder: \"Feature name\",\n    style: inputStyle\n  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"td\", {\n    style: tdStyle\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"input\", {\n    type: \"text\",\n    value: f.value,\n    disabled: readOnly,\n    onChange: e => updateField(i, 'value', e.target.value),\n    placeholder: \"Value\",\n    style: inputStyle\n  })), !readOnly && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"td\", {\n    style: {\n      ...tdStyle,\n      textAlign: 'center'\n    }\n  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"button\", {\n    type: \"button\",\n    title: \"Remove row\",\n    onClick: () => removeRow(i),\n    style: removeBtnStyle\n  }, \"\\u2715\")))))), !readOnly && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"button\", {\n    type: \"button\",\n    onClick: addRow,\n    style: addBtnStyle\n  }, \"+ Add feature\"), readOnly && features.length === 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__[\"default\"].createElement(\"span\", {\n    style: {\n      color: '#999',\n      fontSize: '13px'\n    }\n  }, \"No features defined.\")));\n};\n\n/* ── Styles ── */\n\nconst tableStyle = {\n  width: '100%',\n  borderCollapse: 'collapse',\n  marginBottom: '8px',\n  fontSize: '13px'\n};\nconst thStyle = {\n  padding: '5px 8px',\n  textAlign: 'left',\n  fontWeight: 600,\n  fontSize: '11px',\n  textTransform: 'uppercase',\n  letterSpacing: '0.05em',\n  color: '#666',\n  borderBottom: '2px solid #ddd'\n};\nconst trStyle = {\n  borderBottom: '1px solid #eee'\n};\nconst tdStyle = {\n  padding: '4px 4px'\n};\nconst inputStyle = {\n  width: '100%',\n  padding: '5px 8px',\n  border: '1px solid #ccc',\n  borderRadius: '3px',\n  fontSize: '13px',\n  boxSizing: 'border-box',\n  fontFamily: 'inherit'\n};\nconst removeBtnStyle = {\n  background: 'none',\n  border: '1px solid #ddd',\n  borderRadius: '3px',\n  cursor: 'pointer',\n  padding: '3px 7px',\n  color: '#c0392b',\n  fontSize: '12px',\n  lineHeight: 1\n};\nconst addBtnStyle = {\n  marginTop: '4px',\n  padding: '6px 14px',\n  background: '#0050a0',\n  color: '#fff',\n  border: 'none',\n  borderRadius: '3px',\n  cursor: 'pointer',\n  fontSize: '13px',\n  fontFamily: 'inherit'\n};\n\n//# sourceURL=webpack://admin/./src/form-components/PricingFeatureListFormComponent.tsx?\n}");

/***/ },

/***/ "./node_modules/systemjs-webpack-interop/auto-public-path/1.js"
/*!*********************************************************************!*\
  !*** ./node_modules/systemjs-webpack-interop/auto-public-path/1.js ***!
  \*********************************************************************/
(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

eval("{const autoPublicPath = (__webpack_require__(/*! ./auto-public-path */ \"./node_modules/systemjs-webpack-interop/auto-public-path/auto-public-path.js\").autoPublicPath);\n\nautoPublicPath(1);\n\n\n//# sourceURL=webpack://admin/./node_modules/systemjs-webpack-interop/auto-public-path/1.js?\n}");

/***/ },

/***/ "./node_modules/systemjs-webpack-interop/auto-public-path/auto-public-path.js"
/*!************************************************************************************!*\
  !*** ./node_modules/systemjs-webpack-interop/auto-public-path/auto-public-path.js ***!
  \************************************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {

eval("{const resolveDirectory = (__webpack_require__(/*! ../public-path */ \"./node_modules/systemjs-webpack-interop/public-path.js\").resolveDirectory);\n\nexports.autoPublicPath = function autoPublicPath(rootDirLevel) {\n  if (!rootDirLevel) {\n    rootDirLevel = 1;\n  }\n\n  if (true) {\n    if (false) // removed by dead control flow\n{}\n\n    if (!__webpack_require__.y.meta || !__webpack_require__.y.meta.url) {\n      console.error(\"__system_context__\", __webpack_require__.y);\n      throw Error(\n        \"systemjs-webpack-interop was provided an unknown SystemJS context. Expected context.meta.url, but none was provided\"\n      );\n    }\n\n    __webpack_require__.p = resolveDirectory(\n      __webpack_require__.y.meta.url,\n      rootDirLevel\n    );\n  }\n};\n\n\n//# sourceURL=webpack://admin/./node_modules/systemjs-webpack-interop/auto-public-path/auto-public-path.js?\n}");

/***/ },

/***/ "./node_modules/systemjs-webpack-interop/public-path.js"
/*!**************************************************************!*\
  !*** ./node_modules/systemjs-webpack-interop/public-path.js ***!
  \**************************************************************/
(__unused_webpack_module, exports, __webpack_require__) {

eval("{exports.setPublicPath = function setPublicPath(\n  systemjsModuleName,\n  rootDirectoryLevel\n) {\n  if (!rootDirectoryLevel) {\n    rootDirectoryLevel = 1;\n  }\n  if (\n    typeof systemjsModuleName !== \"string\" ||\n    systemjsModuleName.trim().length === 0\n  ) {\n    throw Error(\n      \"systemjs-webpack-interop: setPublicPath(systemjsModuleName) must be called with a non-empty string 'systemjsModuleName'\"\n    );\n  }\n\n  if (\n    typeof rootDirectoryLevel !== \"number\" ||\n    rootDirectoryLevel <= 0 ||\n    isNaN(rootDirectoryLevel) ||\n    !isInteger(rootDirectoryLevel)\n  ) {\n    throw Error(\n      \"systemjs-webpack-interop: setPublicPath(systemjsModuleName, rootDirectoryLevel) must be called with a positive integer 'rootDirectoryLevel'\"\n    );\n  }\n\n  var moduleUrl;\n  try {\n    moduleUrl = window.System.resolve(systemjsModuleName);\n    if (!moduleUrl) {\n      throw Error();\n    }\n  } catch (err) {\n    throw Error(\n      \"systemjs-webpack-interop: There is no such module '\" +\n        systemjsModuleName +\n        \"' in the SystemJS registry. Did you misspell the name of your module?\"\n    );\n  }\n\n  __webpack_require__.p = resolveDirectory(moduleUrl, rootDirectoryLevel);\n};\n\nfunction resolveDirectory(urlString, rootDirectoryLevel) {\n  // Our friend IE11 doesn't support new URL()\n  // https://github.com/single-spa/single-spa/issues/612\n  // https://gist.github.com/jlong/2428561\n\n  var a = document.createElement(\"a\");\n  a.href = urlString;\n\n  var pathname = a.pathname[0] === \"/\" ? a.pathname : \"/\" + a.pathname;\n  var numDirsProcessed = 0,\n    index = pathname.length;\n  while (numDirsProcessed !== rootDirectoryLevel && index >= 0) {\n    var char = pathname[--index];\n    if (char === \"/\") {\n      numDirsProcessed++;\n    }\n  }\n\n  if (numDirsProcessed !== rootDirectoryLevel) {\n    throw Error(\n      \"systemjs-webpack-interop: rootDirectoryLevel (\" +\n        rootDirectoryLevel +\n        \") is greater than the number of directories (\" +\n        numDirsProcessed +\n        \") in the URL path \" +\n        urlString\n    );\n  }\n\n  var finalPath = pathname.slice(0, index + 1);\n\n  return a.protocol + \"//\" + a.host + finalPath;\n}\n\nexports.resolveDirectory = resolveDirectory;\n\n// borrowed from https://github.com/parshap/js-is-integer/blob/master/index.js\nvar isInteger =\n  Number.isInteger ||\n  function isInteger(val) {\n    return typeof val === \"number\" && isFinite(val) && Math.floor(val) === val;\n  };\n\n\n//# sourceURL=webpack://admin/./node_modules/systemjs-webpack-interop/public-path.js?\n}");

/***/ },

/***/ "@kentico/xperience-admin-components"
/*!******************************************************!*\
  !*** external "@kentico/xperience-admin-components" ***!
  \******************************************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__kentico_xperience_admin_components__;

/***/ },

/***/ "react"
/*!************************!*\
  !*** external "react" ***!
  \************************/
(module) {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE_react__;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/__system_context__ */
/******/ 	(() => {
/******/ 		__webpack_require__.y = __system_context__;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	__webpack_require__("./node_modules/systemjs-webpack-interop/auto-public-path/1.js");
/******/ 	var __webpack_exports__ = __webpack_require__("./src/entry.tsx");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()

			);
		}
	};
});