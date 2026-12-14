import React from 'react';
import { Navigate } from 'react-router-dom';
import {
  hasLabs, physicsTabsFor, subjectOpenFor, useLabClass, useLabsBase, type LabSubject,
} from '../../lib/labAccess';

/**
 * Keeps each student inside their own class's labs. Hiding a card or tab is
 * not enough on its own: a typed or bookmarked URL (a Class 9 student opening
 * the Class 10 circuits lab, a Class 6 student opening Chemistry) would still
 * render it. Anything the student's class doesn't have goes back to the labs
 * home; a class with no labs at all (Class 5) goes back to the portal home.
 */
export const LabGate: React.FC<{
  subject?: LabSubject;
  /** For the standalone Physics pages: the Physics Hub tab they belong to. */
  physicsTab?: string;
  children: React.ReactNode;
}> = ({ subject, physicsTab, children }) => {
  const classNum = useLabClass();
  const labsBase = useLabsBase();

  if (!hasLabs(classNum)) return <Navigate to={labsBase.replace(/\/labs$/, '/home')} replace />;
  if (subject && !subjectOpenFor(subject, classNum)) return <Navigate to={labsBase} replace />;
  if (physicsTab && !physicsTabsFor(classNum).some((tab) => tab.id === physicsTab)) {
    return <Navigate to={labsBase} replace />;
  }
  return <>{children}</>;
};
