import { AlertTriangle, CheckCircle } from 'lucide-react';
import React from 'react';

interface MessageProps {
  type: 'error' | 'success';
  message: string;
}

const Message: React.FC<MessageProps> = ({ type, message }) => {
  if (!message) return null;

  const isError = type === 'error';
  const Icon = isError ? AlertTriangle : CheckCircle;
  const color = isError ? 'red' : 'green';

  return (
    <div
      className={`flex items-center p-3 mb-4 rounded-xl border border-${color}-300 bg-${color}-50 text-${color}-800`}
    >
      <Icon className="w-5 h-5 mr-2" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
};

export default Message;
