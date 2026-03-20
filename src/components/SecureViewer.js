import React, { useEffect } from 'react';
import { Viewer, Worker } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import '@react-pdf-viewer/core/lib/styles/index.css';

const SecureViewer = ({ fileUrl, userEmail }) => {
  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    // Disable download and print buttons in the toolbar
    renderToolbar: (Toolbar) => (
      <Toolbar>
        {(props) => {
          const { ShowSearch, Zoom, ZoomIn, ZoomOut } = props;
          return (
            <div className="flex items-center justify-between w-full p-2 bg-gray-100">
              <ShowSearch />
              <div className="flex gap-2">
                <ZoomOut /> <Zoom /> <ZoomIn />
              </div>
              <span className="text-xs text-red-600 font-bold underline">Protected Content</span>
            </div>
          );
        }}
      </Toolbar>
    ),
  });

  return (
    <div className="relative border shadow-lg h-[800px] overflow-hidden select-none" 
         onContextMenu={(e) => e.preventDefault()}>
      
      {/* Dynamic Watermark Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-20 flex flex-wrap justify-around content-around overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <p key={i} className="rotate-45 text-gray-800 text-sm font-bold">
            {userEmail} - {new Date().toLocaleDateString()}
          </p>
        ))}
      </div>

      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
        <Viewer fileUrl={fileUrl} plugins={[defaultLayoutPluginInstance]} />
      </Worker>
    </div>
  );
};

export default SecureViewer;