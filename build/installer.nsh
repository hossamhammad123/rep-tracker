!macro customUnInstall
  ${ifNot} ${isUpdated}
    DeleteRegKey HKCU "Software\Classes\egyfilter"
  ${endIf}
!macroend
