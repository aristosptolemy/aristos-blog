'use client'
import ContentCopyTwoToneIcon from '@mui/icons-material/ContentCopyTwoTone';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

interface Copy {
  copy: string;
  title: string;
}

export default function CodeCopy({
  copy, title
}: Copy) {
  const colorCodeCopy = (code: string) => {
    navigator.clipboard.writeText(code);
  }

  return (
    <Tooltip title={title}
      disableInteractive
    >
      <IconButton
        color="inherit"
        onClick={() => colorCodeCopy(copy)}
      >
        <ContentCopyTwoToneIcon
          fontSize='small'
        />
      </IconButton>
    </Tooltip>
  )
}


