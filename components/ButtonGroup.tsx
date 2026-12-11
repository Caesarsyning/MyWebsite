"use client";
import { ReactNode } from "react";

type ButtonItem = {
  label: string;
  icon?: ReactNode | false;
  href?: string;
  onClick?: () => void;
};

type ButtonGroupProps = {
  buttons: ButtonItem[];
  btnHeight?: string;
  btnWidth?: string;
};

export default function ButtonGroup({ buttons,  btnHeight, btnWidth}: ButtonGroupProps) {
  return (
    <div className="flex gap-5" role="group">
      {buttons.map((btn) =>
        btn.href ? (
          <a
            key={btn.label}
            href={btn.href}
            className={`flex items-center justify-center text-sm font-medium text-gray-900 border border-gray-900 rounded-lg hover:bg-gray-900 hover:text-white focus:ring-2 focus:ring-gray-500 dark:border-white dark:text-white dark:hover:bg-gray-700 dark:focus:bg-gray-700 transition-colors 
             ${btnHeight? `${btnHeight} flex items-center justify-center`: 'h-auto'} ${btnWidth?`${btnWidth}`: "w-full"}`}
          >
            {btn.icon && <span className="w-4 h-4 mr-2 inline-block">{btn.icon}</span>}
            {btn.label}
          </a>
        ) : (
          <button
            key={btn.label}
            type="button"
            onClick={btn.onClick}
            className={`text-sm font-medium text-gray-900 border border-gray-900 rounded-lg hover:bg-gray-900 hover:text-white focus:ring-2 focus:ring-gray-500 dark:border-white dark:text-white dark:hover:bg-gray-700 dark:focus:bg-gray-700 transition-colors 
             ${btnHeight? `${btnHeight} flex items-center justify-center`: 'h-auto'} ${btnWidth?`${btnWidth}`: "w-full"}`}
          >
            {btn.icon && <span className="w-4 h-4 mr-2 inline-block">{btn.icon}</span>}
            {btn.label}
          </button>
        )
      )}
    </div>
  );
}
